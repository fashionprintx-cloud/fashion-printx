import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: { base: 'text-2xl', x: 'text-3xl' },
  md: { base: 'text-4xl', x: 'text-5xl' },
  lg: { base: 'text-5xl', x: 'text-6xl' },
};

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizes = sizeMap[size];

  return (
    <span className={`font-cursive inline-flex items-baseline leading-none ${className}`}>
      <span
        className={`${sizes.base} text-brand-white`}
        style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}
      >
        Fashion Print
      </span>
      <span
        className={`${sizes.x} text-brand-red font-bold`}
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontWeight: 700,
          textShadow: '0 0 12px rgba(204,0,0,0.5)',
        }}
      >
        X
      </span>
    </span>
  );
}
