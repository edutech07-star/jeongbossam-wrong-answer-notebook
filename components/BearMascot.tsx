"use client";

interface Props {
  size?: number;
  className?: string;
}

/** 귀여운 노란 곰 마스코트 */
export default function BearMascot({ size = 100, className = "" }: Props) {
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
        <radialGradient id="bear-body" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fff8d6" />
          <stop offset="60%" stopColor="#ffe884" />
          <stop offset="100%" stopColor="#f5c419" />
        </radialGradient>
        <radialGradient id="bear-snout" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fffae0" />
          <stop offset="100%" stopColor="#ffe884" />
        </radialGradient>
      </defs>

      {/* 왼쪽 귀 */}
      <circle cx="55" cy="60" r="22" fill="url(#bear-body)" stroke="#e6b300" strokeWidth="3" />
      <circle cx="55" cy="62" r="12" fill="#ffc99c" />

      {/* 오른쪽 귀 */}
      <circle cx="145" cy="60" r="22" fill="url(#bear-body)" stroke="#e6b300" strokeWidth="3" />
      <circle cx="145" cy="62" r="12" fill="#ffc99c" />

      {/* 얼굴 */}
      <circle cx="100" cy="110" r="62" fill="url(#bear-body)" stroke="#e6b300" strokeWidth="3" />

      {/* 주둥이 */}
      <ellipse cx="100" cy="128" rx="30" ry="22" fill="url(#bear-snout)" stroke="#e6b300" strokeWidth="2" />

      {/* 볼터치 */}
      <circle cx="60" cy="120" r="9" fill="#ff89b1" opacity="0.55" />
      <circle cx="140" cy="120" r="9" fill="#ff89b1" opacity="0.55" />

      {/* 눈 */}
      <ellipse cx="82" cy="102" rx="5" ry="6.5" fill="#3a2a4a" />
      <ellipse cx="118" cy="102" rx="5" ry="6.5" fill="#3a2a4a" />
      <circle cx="84" cy="100" r="1.7" fill="#fff" />
      <circle cx="120" cy="100" r="1.7" fill="#fff" />

      {/* 코 */}
      <ellipse cx="100" cy="120" rx="6" ry="4.5" fill="#3a2a4a" />

      {/* 입 */}
      <path d="M100 124 L100 132" stroke="#3a2a4a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M100 132 Q95 138 90 134" stroke="#3a2a4a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M100 132 Q105 138 110 134" stroke="#3a2a4a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
