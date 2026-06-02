"use client";

interface Props {
  size?: number;
  className?: string;
}

/** 귀여운 구름 마스코트 */
export default function CloudMascot({ size = 100, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="cloud-body" cx="40%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="80%" stopColor="#f8fbff" />
          <stop offset="100%" stopColor="#dde6f5" />
        </radialGradient>
      </defs>

      {/* 구름 몸체 */}
      <path
        d="M50 120
           C 18 120, 14 84, 42 78
           C 36 50, 76 38, 88 60
           C 96 42, 130 42, 134 64
           C 168 56, 188 90, 162 108
           C 178 130, 142 138, 130 122
           C 122 142, 84 142, 78 124
           C 64 134, 44 132, 50 120 Z"
        fill="url(#cloud-body)"
        stroke="#a9c0e3"
        strokeWidth="3"
      />

      {/* 볼터치 */}
      <circle cx="78" cy="98" r="9" fill="#ff89b1" opacity="0.55" />
      <circle cx="138" cy="98" r="9" fill="#ff89b1" opacity="0.55" />

      {/* 눈 (반쯤 감은 행복한 눈) */}
      <path
        d="M 86 84 Q 94 76 102 84"
        stroke="#3a2a4a"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 118 84 Q 126 76 134 84"
        stroke="#3a2a4a"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* 입 */}
      <path
        d="M 100 100 Q 110 108 120 100"
        stroke="#3a2a4a"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
