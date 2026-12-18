import { Briefcase, GraduationCap, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { JourneyEntry } from '../types/portfolio';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';

const entryIconMap: Record<JourneyEntry['type'], typeof GraduationCap> = {
  education: GraduationCap,
  leadership: Users,
  experience: Briefcase,
};

const entryLabelMap: Record<JourneyEntry['type'], string> = {
  education: 'Education',
  leadership: 'Leadership',
  experience: 'Experience Placeholder',
};

export function Journey() {
  const { journey } = portfolioData;

  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 / Experience & Education"
          title="My Journey So Far."
          description="Academic foundation in Computer Science (AI & ML), campus leadership, and structured slots ready for internships and engineering milestones."
        />

        <div className="relative mt-12 space-y-8 border-l border-[var(--border-strong)] pl-6 sm:pl-9">
          {journey.map((entry, idx) => {
            const Icon = entryIconMap[entry.type];
            return (
              <Reveal key={entry.id} delay={idx * 0.06}>
                <article
                  className={`relative rounded-2xl border p-6 transition-colors duration-200 sm:p-7 ${
                    entry.isPlaceholder
                      ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/60 hover:border-[var(--accent)]/50'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[37px] top-7 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-primary)] text-[var(--accent-readable)] sm:-left-[49px]"
                  >
                    <Icon className="h-3 w-3" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="text-[var(--accent-readable)] uppercase tracking-[0.14em]">
                          {entryLabelMap[entry.type]}
                        </span>
                        {entry.isPlaceholder && (
                          <span className="rounded border border-[var(--border-strong)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                            Editable
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                        {entry.organization}
                      </p>
                      {entry.subOrganization && (
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {entry.subOrganization}
                        </p>
                      )}
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="inline-block rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                        {entry.period}
                      </span>
                      {entry.location && (
                        <p className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {entry.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.tags && entry.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
