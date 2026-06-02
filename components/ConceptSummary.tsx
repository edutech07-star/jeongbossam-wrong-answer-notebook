"use client";

export interface ConceptData {
  topic: string;
  unit: string;
  summary: string;
  keywords: string[];
  problemType: string;
}

interface ConceptSummaryProps {
  data: ConceptData;
}

/** 주제 분석 및 핵심 개념 요약 카드 */
export default function ConceptSummary({ data }: ConceptSummaryProps) {
  return (
    <div className="card p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">문제 분석 결과</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">주제</p>
          <p className="text-slate-900 font-semibold">{data.topic}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">단원</p>
          <p className="text-slate-900 font-semibold">{data.unit}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">문제 유형</p>
          <p className="text-slate-800">{data.problemType}</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">핵심 키워드</p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {data.keywords.map((kw, i) => (
              <span key={i} className="bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-md border border-indigo-100">
                {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-indigo-50/50 rounded-lg p-4 border border-indigo-100">
        <p className="text-xs text-indigo-700 font-medium uppercase tracking-wide mb-2">단원 핵심 개념 요약</p>
        <p className="text-slate-800 leading-relaxed text-sm whitespace-pre-line">{data.summary}</p>
      </div>
    </div>
  );
}
