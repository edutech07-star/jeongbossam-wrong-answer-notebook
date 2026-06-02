"use client";

const HEARTS = [
  { left: "2%",  size: 22, color: "#ffabc8", delay: "0s",   duration: "8s" },
  { left: "7%",  size: 16, color: "#ff89b1", delay: "3s",   duration: "9s" },
  { left: "12%", size: 28, color: "#ffe884", delay: "1.5s", duration: "11s" },
  { left: "17%", size: 14, color: "#b7ec9d", delay: "4s",   duration: "9s" },
  { left: "22%", size: 20, color: "#ffabc8", delay: "2s",   duration: "10s" },
  { left: "27%", size: 18, color: "#ff6fa3", delay: "5s",   duration: "8s" },
  { left: "32%", size: 26, color: "#b7ec9d", delay: "0.5s", duration: "10s" },
  { left: "37%", size: 14, color: "#ffe884", delay: "3.5s", duration: "9s" },
  { left: "42%", size: 22, color: "#ffabc8", delay: "1s",   duration: "11s" },
  { left: "47%", size: 16, color: "#ff89b1", delay: "4.5s", duration: "8s" },
  { left: "52%", size: 24, color: "#ffe884", delay: "2.5s", duration: "10s" },
  { left: "57%", size: 18, color: "#b7ec9d", delay: "6s",   duration: "9s" },
  { left: "62%", size: 28, color: "#ffabc8", delay: "0s",   duration: "11s" },
  { left: "67%", size: 14, color: "#ff6fa3", delay: "3s",   duration: "8s" },
  { left: "72%", size: 20, color: "#ffe884", delay: "1.5s", duration: "10s" },
  { left: "77%", size: 16, color: "#b7ec9d", delay: "5s",   duration: "9s" },
  { left: "82%", size: 24, color: "#ffabc8", delay: "2s",   duration: "11s" },
  { left: "87%", size: 18, color: "#ff89b1", delay: "4s",   duration: "8s" },
  { left: "92%", size: 22, color: "#ffe884", delay: "0.8s", duration: "10s" },
  { left: "97%", size: 14, color: "#b7ec9d", delay: "3.8s", duration: "9s" },
];

/** 화면 전체에 떠다니는 작은 하트 배경 */
export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {HEARTS.map((h, i) => (
        <svg
          key={i}
          className="absolute bottom-[-30px] animate-rise"
          style={{
            left: h.left,
            width: h.size,
            height: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
          }}
          viewBox="0 0 100 100"
          fill={h.color}
        >
          <path d="M50 88 C 12 60, 4 36, 22 22 C 36 12, 48 18, 50 32 C 52 18, 64 12, 78 22 C 96 36, 88 60, 50 88 Z" />
        </svg>
      ))}
    </div>
  );
}
