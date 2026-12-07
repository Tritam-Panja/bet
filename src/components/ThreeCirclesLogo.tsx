import React from 'react';

interface ThreeCirclesLogoProps {
  className?: string;
  glowIntensity?: 'navbar' | 'footer';
}

export const ThreeCirclesLogo: React.FC<ThreeCirclesLogoProps> = ({
  className = '',
  glowIntensity = 'navbar',
}) => {
  const glowFilter =
    glowIntensity === 'footer'
      ? 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 30px rgba(255, 255, 255, 0.55)) drop-shadow(0 0 55px rgba(255, 255, 255, 0.28))'
      : 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 14px rgba(255, 255, 255, 0.7)) drop-shadow(0 0 26px rgba(255, 255, 255, 0.4))';

  return (
    <svg
      viewBox="0 0 292 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: glowFilter }}
      className={className}
      aria-hidden="true"
    >
      {/* Left circle */}
      <circle
        cx="48"
        cy="48"
        r="39"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />

      {/* Left connector */}
      <line
        x1="91"
        y1="48"
        x2="103"
        y2="48"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Center outer circle */}
      <circle
        cx="146"
        cy="48"
        r="39"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />

      {/* Center inner subtle ring */}
      <circle
        cx="146"
        cy="48"
        r="33"
        stroke="rgba(255, 255, 255, 0.45)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />

      {/* Right connector */}
      <line
        x1="189"
        y1="48"
        x2="201"
        y2="48"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Right circle */}
      <circle
        cx="244"
        cy="48"
        r="39"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};
