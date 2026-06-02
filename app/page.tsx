"use client";

import { useState } from "react";
import SubjectSelector, { type Subject } from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ConceptSummary, { type ConceptData } from "@/components/ConceptSummary";
import GeneratedProblems, { type SimilarProblem, type BlankProblem } from "@/components/GeneratedProblems";

interface GenerateResult {
  concept: ConceptData;
  similarProblems: SimilarProblem[];
  blankProblems: BlankProblem[];
  svg?: string | null;
  tikz?: string | null;
  latex?: string | null;
  figureWarnings?: string[];
  figureErrors?: string[];
}

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [count, setCount] = useState<number>(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!subject || !imageBase64) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Image: imageBase64, subject, count }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "서버 오류가 발생했습니다.");
      }
      const data: GenerateResult = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류");
    } finally {
      setLoading(false);
    }
  };

  const canGenerate = !!subject && !!imageBase64 && !loading;

  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            임하율의 오답노트
          </h1>
          <p className="text-slate-500 mt-3">
            AI 기반 오답 분석 · 유사 문제 생성
          </p>
        </div>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-10">
        {/* 안내 */}
        <p className="text-center text-slate-600 mb-8 text-sm">
          틀린 문제 사진을 업로드하면 AI가 분석하여 유사 문제와 빈칸 채우기 문제를 생성합니다.
        </p>

        {/* STEP 1: 과목 선택 */}
        <section className="card p-6 mb-5">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-indigo-600 text-white font-semibold w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
            <h2 className="text-lg font-semibold text-slate-900">과목 선택</h2>
          </div>
          <SubjectSelector selected={subject} onChange={setSubject} />
        </section>

        {/* STEP 2: 이미지 업로드 */}
        <section className="card p-6 mb-5">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-indigo-600 text-white font-semibold w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
            <h2 className="text-lg font-semibold text-slate-900">문제 사진 업로드</h2>
          </div>
          <ImageUploader onImageSelect={(_, base64) => setImageBase64(base64)} imagePreview={imageBase64} />
        </section>

        {/* STEP 3: 문제 개수 */}
        <section className="card p-6 mb-8">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-indigo-600 text-white font-semibold w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
            <h2 className="text-lg font-semibold text-slate-900">생성할 문제 개수</h2>
          </div>
          <ProblemCountSelector selected={count} onChange={setCount} />
          <p className="text-sm text-slate-500 mt-4">
            유사 문제 <span className="font-semibold text-indigo-600">{count}개</span> + 빈칸 채우기 <span className="font-semibold text-indigo-600">10개</span> 생성
          </p>
        </section>

        {/* 생성 버튼 */}
        <div className="flex justify-center mb-6">
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className={`px-10 py-3.5 rounded-xl text-base font-semibold transition-colors
              ${canGenerate
                ? "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-sm"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
          >
            {loading ? "문제를 생성하고 있습니다..." : "문제 생성하기"}
          </button>
        </div>

        {/* 안내 */}
        {!subject && !imageBase64 && (
          <p className="text-center text-sm text-slate-400">과목을 선택하고 문제 사진을 업로드해 주세요</p>
        )}
        {subject && !imageBase64 && (
          <p className="text-center text-sm text-slate-400">문제 사진을 업로드해 주세요</p>
        )}
        {!subject && imageBase64 && (
          <p className="text-center text-sm text-slate-400">과목을 선택해 주세요</p>
        )}

        {/* 에러 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mt-4">
            {error}
          </div>
        )}

        {/* 결과 */}
        {result && (
          <div className="mt-10 pt-8 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">
              분석 및 생성 결과
            </h2>
            <ConceptSummary data={result.concept} />

            {result.svg && (
              <div className="card p-6 mt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-3">문제 도형</h3>
                <div
                  className="flex justify-center items-center bg-slate-50 rounded-xl p-4 border border-slate-200"
                  dangerouslySetInnerHTML={{ __html: result.svg }}
                />
                {result.figureWarnings && result.figureWarnings.length > 0 && (
                  <details className="mt-3 text-xs text-slate-500">
                    <summary className="cursor-pointer font-medium">
                      도형 경고 {result.figureWarnings.length}건
                    </summary>
                    <ul className="list-disc pl-5 mt-1">
                      {result.figureWarnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </details>
                )}
                {result.tikz && (
                  <details className="mt-2 text-xs text-slate-500">
                    <summary className="cursor-pointer font-medium">TikZ 코드 (시험지용)</summary>
                    <pre className="mt-1 p-2 bg-slate-50 rounded overflow-x-auto text-[11px]">{result.tikz}</pre>
                  </details>
                )}
              </div>
            )}

            {result.figureErrors && result.figureErrors.length > 0 && !result.svg && (
              <div className="card p-4 mt-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-800">도형은 그리지 못했습니다 (문제 텍스트는 정상 생성됨)</p>
                <ul className="list-disc pl-5 mt-1">
                  {result.figureErrors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6">
              <GeneratedProblems
                similarProblems={result.similarProblems}
                blankProblems={result.blankProblems}
              />
            </div>
          </div>
        )}
      </main>

      {/* 푸터 */}
      <footer className="py-8 text-center border-t border-slate-200 bg-white">
        <p className="text-sm text-slate-400">
          임하율의 오답노트 · AI 기반 학습 도구
        </p>
      </footer>
    </div>
  );
}
