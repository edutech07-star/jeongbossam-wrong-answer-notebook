"use client";

export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

const SUBJECTS: Subject[] = ["국어", "영어", "수학", "과학", "역사"];

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

/** 5과목 선택 버튼 */
export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {SUBJECTS.map((label) => {
        const active = selected === label;
        return (
          <button
            key={label}
            onClick={() => onChange(label)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors
              ${active
                ? "bg-indigo-600 text-white border-indigo-600"
                : "bg-white text-slate-700 border-slate-300 hover:border-indigo-400 hover:text-indigo-600"
              }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
