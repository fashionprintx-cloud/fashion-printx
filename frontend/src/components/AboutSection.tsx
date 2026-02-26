import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Shield, Zap, Award, type LucideIcon } from 'lucide-react';

interface Pillar {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const pillars: Pillar[] = [
  {
    icon: <Zap size={28} className="text-brand-red" />,
    title: 'Performance First',
    desc: 'Every garment is engineered with high-performance fabrics that move with your body, not against it.',
  },
  {
    icon: <Shield size={28} className="text-brand-red" />,
    title: 'Built to Last',
    desc: 'Premium stitching and durable materials that withstand the most brutal training sessions.',
  },
  {
    icon: <Award size={28} className="text-brand-red" />,
    title: 'Elite Aesthetics',
    desc: 'Look as powerful as you feel. Designed for athletes who demand both function and style.',
  },
];

interface PillarCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
}

function PillarCard({ icon, title, desc, delay }: PillarCardProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`section-animate ${isVisible ? 'visible' : ''} flex gap-5 p-6 border border-brand-black-border bg-brand-black-card card-glow transition-all duration-500`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="shrink-0 mt-1">{icon}</div>
      <div>
        <h4 className="font-display text-xl text-brand-white tracking-wider mb-2">
          {title.toUpperCase()}
        </h4>
        <p className="text-brand-white-muted text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation(0.15);

  return (
    <section id="about" className="py-20 md:py-28 bg-brand-black relative overflow-hidden">
      {/* Decorative red glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div
            ref={sectionRef as React.RefObject<HTMLDivElement>}
            className={`section-animate ${isVisible ? 'visible' : ''}`}
          >
            <span className="text-brand-red uppercase tracking-[0.4em] text-xs font-semibold">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-white tracking-wider mt-3 leading-tight">
              FORGED IN THE GYM. <br />
              <span className="text-brand-red">BORN FOR LEGENDS.</span>
            </h2>
            <div className="red-divider-left" />
            <p className="text-brand-white-muted text-sm md:text-base leading-relaxed mt-6 max-w-lg">
              Fashion PrintX was born from a simple belief: serious athletes deserve serious gear.
              We don't make clothes for the casual. We craft apparel for those who live and breathe
              the iron lifestyle — the ones who show up every single day.
            </p>
            <p className="text-brand-white-muted text-sm md:text-base leading-relaxed mt-4 max-w-lg">
              Every piece in our collection is a statement. A declaration that you are not here to
              blend in. You are here to dominate.
            </p>
            <button className="btn-red mt-8 text-sm">
              Join the Movement
            </button>
          </div>

          {/* Right: Pillars */}
          <div className="space-y-6">
            {pillars.map((pillar, i) => (
              <PillarCard
                key={pillar.title}
                icon={pillar.icon}
                title={pillar.title}
                desc={pillar.desc}
                delay={i * 100}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
