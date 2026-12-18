import { useState } from 'react';
import { Award, ExternalLink, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { CertificationItem } from '../types/portfolio';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';

type FilterType = 'All' | CertificationItem['category'];

const FILTERS: FilterType[] = [
  'All',
  'Certification',
  'Workshop',
  'Competition',
  'Hackathon',
];

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const { certifications } = portfolioData;

  const filtered =
    activeFilter === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  return (
    <section
      id="certifications"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="06 / Credentials"
            title="Learning Never Stops."
            description="Verified courses, technical workshops, and competitions completed alongside university coursework."
          />

          {certifications.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter credentials by category"
              className="flex flex-wrap gap-1.5"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--accent-readable)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <Reveal className="mt-12">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-14 text-center">
              <Award className="h-8 w-8 text-[var(--text-muted)]" />
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                No {activeFilter === 'All' ? 'credentials' : activeFilter.toLowerCase()} entries yet
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">
                Add verified certificates, hackathons, or competition credentials in{' '}
                <code className="font-mono text-xs text-[var(--accent-readable)]">
                  src/data/portfolio.ts
                </code>{' '}
                to display them here.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
                  <div>
                    {item.image && (
                      <div className="mb-4 overflow-hidden rounded-lg border border-[var(--border-subtle)]">
                        <img
                          src={item.image}
                          alt={`${item.title} certificate`}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-readable)]">
                        {item.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                      {item.category === 'Competition' || item.category === 'Hackathon' ? (
                        <Trophy className="h-3.5 w-3.5 shrink-0 text-[var(--accent-readable)]" />
                      ) : (
                        <Award className="h-3.5 w-3.5 shrink-0 text-[var(--accent-readable)]" />
                      )}
                      <span>{item.issuer}</span>
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                    <span className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {item.credentialId ? `ID: ${item.credentialId}` : 'Verified entry'}
                    </span>

                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-readable)] hover:underline"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
