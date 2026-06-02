"use client";

interface Props {
  size?: number;
  className?: string;
}

/** 귀여운 연두색 별 마스코트 */
export default function StarMascot({ size = 100, className = "" }: Props) {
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
        <radialGradient id="star-body" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#eaffd9" />
          <stop offset="60%" stopColor="#b7ec9d" />
          <stop offset="100%" stopColor="#6fb74a" />
        </radialGradient>
      </defs>

      {/* 별 모양 */}
      <path
        d="M100 20 L120 76 L180 80 L132 116 L150 174 L100 142 L50 174 L68 116 L20 80 L80 76 Z"
        fill="url(#star-body)"
        stroke="#5a9c39"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* 볼터치 */}
      <circle cx="78" cy="110" r="7" fill="#ff89b1" opacity="0.6" />
      <circle cx="122" cy="110" r="7" fill="#ff89b1" opacity="0.6" />

      {/* 눈 */}
      <ellipse cx="88" cy="98" rx="4.5" ry="6" fill="#3a2a4a" />
      <ellipse cx="112" cy="98" rx="4.5" ry="6" fill="#3a2a4a" />
      <circle cx="90" cy="96" r="1.6" fill="#fff" />
      <circle cx="114" cy="96" r="1.6" fill="#fff" />

      {/* 윙크 입 */}
      <path
        d="M 88 115 Q 100 125 112 115"
        stroke="#3a2a4a"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* 반짝 */}
      <circle cx="65" cy="60" r="3" fill="#fff" opacity="0.85" />
      <circle cx="140" cy="55" r="2" fill="#fff" opacity="0.85" />
    </svg>
  );
}
