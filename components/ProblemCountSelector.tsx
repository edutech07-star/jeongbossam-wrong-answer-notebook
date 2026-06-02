"use client";

const COUNTS = [1, 2, 3, 5, 7, 10];

interface ProblemCountSelectorProps {
  selected: number;
  onChange: (count: number) => void;
}

/** 생성할 문제 개수 선택 */
export default function ProblemCountSelector({ selected, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {COUNTS.map((count) => {
        const active = selected === count;
        return (
          <button
            key={count}
            onClick={() => onChange(count)}
            className={`w-12 h-12 rounded-lg text-sm font-semibold border transition-colors
              ${active
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-slate-700 border-slate-300 hover:border-indigo-400 hover:text-indigo-600"
              }`}
          >
            {count}
          </button>
        );
      })}
    </div>
  );
}
