import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const quotes = [
  {
    quote: 'No Pain No Gain',
    subtext: 'Every rep, every drop of sweat is a step closer to greatness.',
    author: '— The Iron Creed',
  },
  {
    quote: 'Discipline Builds Legends',
    subtext: 'Champions are not born in the spotlight. They are forged in the dark.',
    author: '— Fashion PrintX',
  },
  {
    quote: 'Outwork Everyone',
    subtext: 'When others rest, you grind. That is the difference between good and legendary.',
    author: '— The Grind Mentality',
  },
];

function QuoteCard({ quote, subtext, author, delay }: { quote: string; subtext: string; author: string; delay: number }) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`section-animate ${isVisible ? 'visible' : ''} relative border border-brand-black-border bg-brand-black-card p-8 md:p-10 card-glow transition-all duration-500`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Red accent top bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-red to-transparent" />

      {/* Large quote mark */}
      <div className="font-display text-8xl text-brand-red/15 leading-none absolute top-4 left-6 select-none">
        "
      </div>

      <div className="relative z-10">
        <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-brand-white tracking-wider mb-4 leading-tight">
          {quote.toUpperCase()}
        </h3>
        <div className="red-divider-left" />
        <p className="text-brand-white-muted text-sm md:text-base leading-relaxed mt-4 max-w-md">
          {subtext}
        </p>
        <p className="text-brand-red text-xs uppercase tracking-widest mt-4 font-semibold">
          {author}
        </p>
      </div>
    </div>
  );
}

export default function MotivationalQuotes() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation(0.1);

  return (
    <section id="quotes" className="py-20 md:py-28 bg-brand-black relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #CC0000 0, #CC0000 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Red glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className={`section-animate ${sectionVisible ? 'visible' : ''} text-center mb-16`}
        >
          <span className="text-brand-red uppercase tracking-[0.4em] text-xs font-semibold">
            The Mindset
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-brand-white tracking-wider mt-3">
            WORDS THAT FORGE IRON WILL
          </h2>
          <div className="red-divider" />
        </div>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <QuoteCard key={q.quote} {...q} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}
