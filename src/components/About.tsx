import { Brain, Code2, GraduationCap, Layers, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';
import type { BentoCardItem } from '../types/portfolio';

const iconMap: Record<BentoCardItem['icon'], typeof GraduationCap> = {
  graduation: GraduationCap,
  code: Code2,
  brain: Brain,
  target: Target,
  layers: Layers,
};

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / About"
          title={about.heading}
          description="Grounded in computer science fundamentals, driven by applied artificial intelligence and clean software architecture."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Narrative + Dateless Personal Timeline */}
          <div className="lg:col-span-6">
            <Reveal className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Progression Track
              </h3>
              <ol className="mt-4 space-y-3 border-l border-[var(--border-strong)] pl-5">
                {about.timelineSteps.map((step, idx) => (
                  <li key={step} className="relative flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg-primary)]"
                    />
                    <span className="font-mono text-xs text-[var(--accent-readable)]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-[var(--text-primary)] sm:text-[15px]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Right Column: Compact Bento Info Grid */}
          <div className="lg:col-span-6">
            <div className="grid gap-3.5 sm:grid-cols-2">
              {about.bentoCards.map((card, index) => {
                const Icon = iconMap[card.icon];
                const isWide = index === 0 || index === about.bentoCards.length - 1;
                return (
                  <Reveal
                    key={card.id}
                    delay={index * 0.05}
                    className={isWide ? 'sm:col-span-2' : ''}
                  >
                    <div className="group h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          {card.label}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent-readable)]">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {card.value}
                      </p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {card.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
