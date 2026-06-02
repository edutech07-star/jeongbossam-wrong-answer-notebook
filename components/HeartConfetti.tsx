"use client";

const SPARKLES = [
  { top: "8%",  left: "30%", size: 18, color: "#ff6fa3", delay: "0.2s" },
  { top: "14%", left: "70%", size: 14, color: "#ffe884", delay: "0.6s" },
  { top: "22%", left: "8%",  size: 22, color: "#b7ec9d", delay: "1s" },
  { top: "26%", left: "92%", size: 16, color: "#ffabc8", delay: "0.4s" },
  { top: "38%", left: "4%",  size: 14, color: "#ff89b1", delay: "0.8s" },
  { top: "42%", left: "96%", size: 18, color: "#ffe884", delay: "1.2s" },
  { top: "55%", left: "12%", size: 16, color: "#ff6fa3", delay: "0.3s" },
  { top: "58%", left: "88%", size: 22, color: "#b7ec9d", delay: "0.9s" },
  { top: "70%", left: "6%",  size: 18, color: "#ffabc8", delay: "0.5s" },
  { top: "72%", left: "94%", size: 14, color: "#ff89b1", delay: "1.1s" },
  { top: "84%", left: "20%", size: 20, color: "#ffe884", delay: "0.7s" },
  { top: "86%", left: "80%", size: 16, color: "#b7ec9d", delay: "0.1s" },
];

/** 화면 곳곳에 두근거리는 작은 하트 스파클 */
export default function HeartConfetti() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {SPARKLES.map((s, i) => (
        <svg
          key={i}
          className="absolute animate-heartbeat"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            opacity: 0.75,
          }}
          viewBox="0 0 100 100"
          fill={s.color}
        >
          <path d="M50 88 C 12 60, 4 36, 22 22 C 36 12, 48 18, 50 32 C 52 18, 64 12, 78 22 C 96 36, 88 60, 50 88 Z" />
        </svg>
      ))}
    </div>
  );
}
