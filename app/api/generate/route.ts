import OpenAI from "openai";
import type { ChatCompletion } from "openai/resources/chat/completions";
import { NextRequest, NextResponse } from "next/server";
import {
  normalizeFigureSpec,
  validateFigureSpec,
  renderMathFigure,
  renderMathFigureSvg,
  wrapTikzDocument,
} from "@/lib/math/renderMathFigure";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  const { base64Image, subject, count } = await req.json();

  if (!base64Image || !subject || !count) {
    return NextResponse.json({ error: "필수 값이 누락되었습니다." }, { status: 400 });
  }

  const systemPrompt = `당신은 중학교 ${subject} 전문 교사입니다. 학생이 업로드한 문제 이미지를 분석하여 JSON 형식으로 응답합니다.
응답은 반드시 아래 JSON 구조를 따르세요 (마크다운 코드블록 없이 JSON만 출력):
{
  "concept": {
    "topic": "주제명",
    "unit": "단원명",
    "summary": "단원 핵심 개념 요약 (3~5줄)",
    "keywords": ["키워드1", "키워드2", "키워드3"],
    "problemType": "문제 유형"
  },
  "similarProblems": [
    {
      "number": 1,
      "question": "문제 내용",
      "options": ["선택지1", "선택지2", "선택지3", "선택지4", "선택지5"],
      "answer": "정답",
      "explanation": "해설"
    }
  ],
  "blankProblems": [
    {
      "number": 1,
      "sentence": "핵심 개념 문장 (빈칸은 ___로 표시)",
      "answer": "빈칸 정답",
      "hint": "힌트 (선택)"
    }
  ],
  "figureSpec": null
}
규칙:
- similarProblems는 정확히 ${count}개 생성
- blankProblems는 반드시 10개 생성 (난이도 쉬움→어려움 순)
- 객관식이 아닌 경우 options는 빈 배열
- 업로드한 문제의 주제와 유형을 그대로 반영한 유사 문제를 생성하세요

도형이 있는 수학 문제일 때만 "figureSpec"을 다음 두 형식 중 하나로 채우세요. 도형이 없으면 "figureSpec": null.

[평면도형] 삼각형/사각형/원
{
  "kind": "geometry2d",
  "figureType": "triangle" | "quadrilateral" | "circle",
  "points": { "A": [x, y], "B": [x, y], "C": [x, y] },
  "segments": [["A","B"], ["B","C"], ["C","A"]],
  "labels": ["A","B","C"],
  "measurements": [{ "type": "length"|"angle", "target": "AB", "label": "5cm" }]
}

[입체도형] 정육면체/직육면체/각기둥/각뿔/원기둥/원뿔/구
{
  "kind": "solid3d",
  "solidType": "cube"|"cuboid"|"prism"|"pyramid"|"cylinder"|"cone"|"sphere",
  "width": 4, "depth": 4, "height": 4,
  "base": { "type": "regular", "sides": 3, "edge": 4 },
  "radius": 3,
  "labels": ["A","B","C","D","E","F"],
  "view": { "projection": "isometric", "hiddenLineStyle": "dashed" }
}
- cube/cuboid: width/depth/height만 필요
- prism: base.sides, base.edge, height 필요
- pyramid/cylinder/cone/sphere: 해당 치수 필드만 채우기`;

  const response = (await openai.chat.completions.create({
    model: "gpt-4o",
    max_tokens: 4096,
    stream: false,
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: { url: `data:image/jpeg;base64,${base64Image}`, detail: "high" },
          },
          {
            type: "text",
            text: `중학교 ${subject} 문제입니다. 위 시스템 지시에 따라 분석하고 유사 문제 ${count}개와 빈칸 채우기 10개를 JSON으로 생성하세요. 도형이 있다면 figureSpec도 채워주세요.`,
          },
        ],
      },
    ],
  })) as ChatCompletion;

  const raw = response.choices[0].message.content ?? "";

  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return NextResponse.json({ error: "AI 응답 파싱 실패", raw }, { status: 500 });
  }

  const data = JSON.parse(jsonMatch[0]);

  // === 도형 파이프라인: normalize → validate → render ===
  // GPT를 믿지 말고 항상 이 순서를 거친다. 도형 실패는 문제 텍스트를 죽이지 않는다.
  let figureSpec = null;
  let figureWarnings: string[] = [];
  let figureErrors: string[] = [];
  let tikz: string | null = null;
  let latex: string | null = null;
  let svg: string | null = null;

  try {
    const problemText =
      data?.concept?.summary ?? data?.concept?.topic ?? "";
    const normalized = normalizeFigureSpec(data.figureSpec, problemText);
    const validation = validateFigureSpec(normalized.figure);

    figureSpec = normalized.figure;
    figureWarnings = [...normalized.warnings, ...validation.warnings];
    figureErrors = validation.errors;

    console.log("[figure] normalize warnings =", normalized.warnings);
    console.log("[figure] validation =", validation);

    if (normalized.figure && validation.ok) {
      tikz = renderMathFigure(normalized.figure);
      latex = wrapTikzDocument(tikz);
      svg = renderMathFigureSvg(normalized.figure);
    } else {
      console.warn("[figure] skipped rendering due to validation errors");
    }
  } catch (err) {
    console.error("[figure] pipeline failed", err);
    figureErrors = [err instanceof Error ? err.message : String(err)];
  }

  return NextResponse.json({
    ...data,
    figureSpec,
    figureWarnings,
    figureErrors,
    tikz,
    latex,
    svg,
  });
}
