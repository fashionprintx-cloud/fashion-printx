import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function BannerSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const handleShopNow = () => {
    const el = document.querySelector('#products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-brand-red">
      {/* Diagonal pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, #000 0, #000 1px, transparent 0, transparent 50%)',
          backgroundSize: '12px 12px',
        }}
      />

      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-black/20 rounded-full blur-3xl pointer-events-none" />

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`section-animate ${isVisible ? 'visible' : ''} max-w-4xl mx-auto px-6 text-center relative z-10`}
      >
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-brand-white tracking-wider leading-none mb-6">
          WEAR YOUR <br /> DEDICATION
        </h2>
        <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Limited drops. Unlimited intensity. Be the first to own the gear that defines the grind.
        </p>
        <button
          onClick={handleShopNow}
          className="bg-brand-black text-brand-white font-bold uppercase tracking-widest px-10 py-4 text-base transition-all duration-300 hover:bg-brand-black/80"
          style={{ boxShadow: '0 0 0 transparent' }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px 4px rgba(0,0,0,0.5)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 0 transparent';
          }}
        >
          Shop the Drop
        </button>
      </div>
    </section>
  );
}
