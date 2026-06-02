"use client";

interface HeartMascotProps {
  size?: number;
  className?: string;
}

/** 임하율 하트 마스코트 (연두/노랑/핑크 하트 컴포지션) */
export default function HeartMascot({ size = 140, className = "" }: HeartMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="big-heart" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffe1ec" />
          <stop offset="55%" stopColor="#ffabc8" />
          <stop offset="100%" stopColor="#ff6fa3" />
        </radialGradient>
        <radialGradient id="green-heart" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#eaffd9" />
          <stop offset="60%" stopColor="#b7ec9d" />
          <stop offset="100%" stopColor="#6fb74a" />
        </radialGradient>
        <radialGradient id="yellow-heart" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fffae0" />
          <stop offset="60%" stopColor="#ffe884" />
          <stop offset="100%" stopColor="#f5c419" />
        </radialGradient>
      </defs>

      {/* 작은 노랑 하트 (좌상) */}
      <g transform="translate(18 28) scale(0.45)">
        <path
          d="M50 88 C 12 60, 4 36, 22 22 C 36 12, 48 18, 50 32 C 52 18, 64 12, 78 22 C 96 36, 88 60, 50 88 Z"
          fill="url(#yellow-heart)"
          stroke="#e6b300"
          strokeWidth="3"
        />
      </g>

      {/* 작은 연두 하트 (우상) */}
      <g transform="translate(132 22) scale(0.4)">
        <path
          d="M50 88 C 12 60, 4 36, 22 22 C 36 12, 48 18, 50 32 C 52 18, 64 12, 78 22 C 96 36, 88 60, 50 88 Z"
          fill="url(#green-heart)"
          stroke="#5a9c39"
          strokeWidth="3"
        />
      </g>

      {/* 가운데 큰 핑크 하트 (얼굴) */}
      <g transform="translate(100 110)">
        <path
          d="M0 60 C -55 25, -65 -10, -40 -28 C -22 -38, -6 -32, 0 -18 C 6 -32, 22 -38, 40 -28 C 65 -10, 55 25, 0 60 Z"
          fill="url(#big-heart)"
          stroke="#e6477f"
          strokeWidth="3"
        />
        {/* 볼터치 */}
        <circle cx="-22" cy="10" r="6" fill="#ff89b1" opacity="0.55" />
        <circle cx="22" cy="10" r="6" fill="#ff89b1" opacity="0.55" />
        {/* 눈 (반짝) */}
        <ellipse cx="-13" cy="-6" rx="4" ry="5.5" fill="#3a2a4a" />
        <ellipse cx="13" cy="-6" rx="4" ry="5.5" fill="#3a2a4a" />
        <circle cx="-11.5" cy="-8" r="1.4" fill="#fff" />
        <circle cx="14.5" cy="-8" r="1.4" fill="#fff" />
        {/* 미소 */}
        <path
          d="M -10 8 Q 0 18, 10 8"
          stroke="#3a2a4a"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 작은 핑크 하트 (좌하) */}
      <g transform="translate(8 132) scale(0.35)">
        <path
          d="M50 88 C 12 60, 4 36, 22 22 C 36 12, 48 18, 50 32 C 52 18, 64 12, 78 22 C 96 36, 88 60, 50 88 Z"
          fill="url(#big-heart)"
          stroke="#e6477f"
          strokeWidth="3"
        />
      </g>

      {/* 작은 노랑 하트 (우하) */}
      <g transform="translate(150 142) scale(0.32)">
        <path
          d="M50 88 C 12 60, 4 36, 22 22 C 36 12, 48 18, 50 32 C 52 18, 64 12, 78 22 C 96 36, 88 60, 50 88 Z"
          fill="url(#yellow-heart)"
          stroke="#e6b300"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
