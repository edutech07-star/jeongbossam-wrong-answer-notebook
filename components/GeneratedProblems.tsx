"use client";

import { useState } from "react";

export interface SimilarProblem {
  number: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface BlankProblem {
  number: number;
  sentence: string;
  answer: string;
  hint?: string;
}

interface GeneratedProblemsProps {
  similarProblems: SimilarProblem[];
  blankProblems: BlankProblem[];
}

const CIRCLED = ["①", "②", "③", "④", "⑤"];

/** 생성된 유사 문제와 빈칸 채우기 10문제 표시 */
export default function GeneratedProblems({ similarProblems, blankProblems }: GeneratedProblemsProps) {
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});

  const toggleAnswer = (key: string) => {
    setShowAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-10">
      {/* 유사 문제 */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          유사 문제 <span className="text-slate-400 font-normal">({similarProblems.length}개)</span>
        </h3>
        <div className="space-y-4">
          {similarProblems.map((p) => (
            <div key={p.number} className="card p-5">
              <p className="font-medium text-slate-900 mb-3">
                <span className="inline-flex items-center justify-center bg-indigo-600 text-white text-xs font-semibold w-6 h-6 rounded-md mr-2.5">
                  {p.number}
                </span>
                {p.question}
              </p>
              {p.options && p.options.length > 0 && (
                <ol className="space-y-1.5 mb-4 pl-9">
                  {p.options.map((opt, i) => (
                    <li key={i} className="text-slate-700 text-sm">
                      <span className="font-medium mr-2">{CIRCLED[i] ?? `${i + 1}.`}</span>
                      {opt}
                    </li>
                  ))}
                </ol>
              )}
              <button
                onClick={() => toggleAnswer(`s-${p.number}`)}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
              >
                {showAnswers[`s-${p.number}`] ? "정답 숨기기 ▲" : "정답 보기 ▼"}
              </button>
              {showAnswers[`s-${p.number}`] && (
                <div className="mt-3 bg-slate-50 rounded-lg p-4 border border-slate-200">
                  <p className="text-slate-900 font-semibold text-sm">정답: {p.answer}</p>
                  <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">{p.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          핵심 개념 빈칸 채우기 <span className="text-slate-400 font-normal">(10문제)</span>
        </h3>
        <div className="space-y-3">
          {blankProblems.map((p) => (
            <div key={p.number} className="card p-5">
              <p className="text-slate-900 mb-2">
                <span className="inline-flex items-center justify-center bg-slate-700 text-white text-xs font-semibold w-6 h-6 rounded-md mr-2.5">
                  {p.number}
                </span>
                {p.sentence}
              </p>
              {p.hint && <p className="text-xs text-slate-500 mb-2 pl-9">힌트: {p.hint}</p>}
              <button
                onClick={() => toggleAnswer(`b-${p.number}`)}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
              >
                {showAnswers[`b-${p.number}`] ? "정답 숨기기 ▲" : "정답 보기 ▼"}
              </button>
              {showAnswers[`b-${p.number}`] && (
                <div className="mt-3 bg-slate-50 rounded-lg px-4 py-3 border border-slate-200">
                  <p className="text-slate-900 font-semibold text-sm">정답: {p.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
