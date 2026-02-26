import React, { useRef, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleShopNow = () => {
    const el = document.querySelector('#products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJoinMovement = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollDown = () => {
    const el = document.querySelector('#quotes');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.png')" }}
      />

      {/* Dark Overlay - layered for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/80 via-brand-black/60 to-brand-black/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black/70 via-transparent to-brand-black/70" />

      {/* Red accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-headline */}
        <div
          className={`transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block text-brand-red uppercase tracking-[0.4em] text-xs md:text-sm font-semibold mb-6 border border-brand-red/40 px-4 py-1.5">
            Premium Gym Apparel
          </span>
        </div>

        {/* Main Headline */}
        <div
          className={`transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-brand-white leading-none tracking-wider mb-2">
            TRAIN HARD.
          </h1>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-none tracking-wider mb-8">
            <span className="text-brand-red text-glow-red">WEAR</span>{' '}
            <span className="text-brand-white">STRONG.</span>
          </h1>
        </div>

        {/* Subtext */}
        <div
          className={`transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-brand-white-muted text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed tracking-wide">
            Engineered for the relentless. Built for those who refuse to quit.
            Wear your dedication.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <button onClick={handleShopNow} className="btn-red text-base min-w-[180px]">
            Shop Now
          </button>
          <button onClick={handleJoinMovement} className="btn-outline-red text-base min-w-[180px]">
            Join the Movement
          </button>
        </div>

        {/* Stats Row */}
        <div
          className={`mt-16 flex flex-wrap justify-center gap-8 md:gap-16 transition-all duration-700 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {[
            { value: '10K+', label: 'Athletes' },
            { value: '50+', label: 'Products' },
            { value: '100%', label: 'Premium Quality' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl md:text-4xl text-brand-red">{stat.value}</div>
              <div className="text-brand-white-muted text-xs uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-white/50 hover:text-brand-red transition-colors duration-300 animate-bounce focus:outline-none"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
