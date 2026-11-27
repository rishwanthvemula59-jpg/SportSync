import React from 'react';

interface CricketJerseyProps {
  color: string;
  accent: string;
  label: string;
}

export const CricketJersey: React.FC<CricketJerseyProps> = ({ color, accent, label }) => {
  return (
    <svg
      viewBox="0 0 88 88"
      width="68"
      height="68"
      role="img"
      aria-label={`Cricket jersey for ${label}`}
    >
      {/* Jersey body & sleeves */}
      <path
        d="M27 14 L10 26 L18 40 L26 35 L26 74 L62 74 L62 35 L70 40 L78 26 L61 14 L52 18 C48 21 40 21 36 18 Z"
        fill={color}
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Collar */}
      <path
        d="M35 16 C39 23 49 23 53 16"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Subtle chest stripe */}
      <rect x="27" y="42" width="34" height="3" fill={accent} opacity="0.45" />
      {/* Team identifier */}
      <text
        x="44"
        y="37"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13"
        fontWeight="700"
        fontFamily="Manrope, sans-serif"
      >
        {label}
      </text>
    </svg>
  );
};
