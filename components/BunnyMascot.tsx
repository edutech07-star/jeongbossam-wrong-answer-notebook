"use client";

interface Props {
  size?: number;
  className?: string;
}

/** 귀여운 핑크 토끼 마스코트 */
export default function BunnyMascot({ size = 100, className = "" }: Props) {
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
        <radialGradient id="bunny-body" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#ffe6f0" />
          <stop offset="100%" stopColor="#ffc2da" />
        </radialGradient>
        <radialGradient id="bunny-ear-inner" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#ffabc8" />
          <stop offset="100%" stopColor="#ff89b1" />
        </radialGradient>
      </defs>

      {/* 왼쪽 귀 */}
      <ellipse cx="68" cy="50" rx="16" ry="40" fill="url(#bunny-body)" stroke="#e6477f" strokeWidth="3" />
      <ellipse cx="68" cy="55" rx="8" ry="28" fill="url(#bunny-ear-inner)" />

      {/* 오른쪽 귀 */}
      <ellipse cx="132" cy="50" rx="16" ry="40" fill="url(#bunny-body)" stroke="#e6477f" strokeWidth="3" />
      <ellipse cx="132" cy="55" rx="8" ry="28" fill="url(#bunny-ear-inner)" />

      {/* 얼굴 */}
      <circle cx="100" cy="120" r="55" fill="url(#bunny-body)" stroke="#e6477f" strokeWidth="3" />

      {/* 볼터치 */}
      <circle cx="70" cy="128" r="9" fill="#ff89b1" opacity="0.55" />
      <circle cx="130" cy="128" r="9" fill="#ff89b1" opacity="0.55" />

      {/* 눈 */}
      <ellipse cx="84" cy="112" rx="5" ry="7" fill="#3a2a4a" />
      <ellipse cx="116" cy="112" rx="5" ry="7" fill="#3a2a4a" />
      <circle cx="86" cy="109" r="1.8" fill="#fff" />
      <circle cx="118" cy="109" r="1.8" fill="#fff" />

      {/* 코 */}
      <path d="M96 128 Q100 132 104 128 Q102 134 100 134 Q98 134 96 128 Z" fill="#ff6fa3" />

      {/* 입 */}
      <path d="M100 134 Q96 140 92 138" stroke="#3a2a4a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M100 134 Q104 140 108 138" stroke="#3a2a4a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
