import { useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderPlus, Github, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 / Selected Work"
          title="Things I've Built."
          description="Practical software engineering and AI/ML systems focused on clean architecture, explainability, and real-world utility."
        />

        <div className="mt-12 space-y-8">
          {projects.map((project, index) => {
            if (project.isPlaceholder) {
              return (
                <Reveal key={project.id} delay={index * 0.06}>
                  <article className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/60 p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                      <div className="max-w-2xl">
                        <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-readable)]">
                          <span>{project.number}</span>
                          <span className="text-[var(--text-muted)]">/</span>
                          <span className="text-[var(--text-muted)]">{project.category}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-readable)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <FolderPlus className="h-4 w-4" />
                          <span>How to Add Projects</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            return (
              <Reveal key={project.id} delay={index * 0.06}>
                <article
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-colors duration-300 hover:border-[var(--border-strong)]"
                >
                  <div className="grid lg:grid-cols-12">
                    {/* Visual Preview Column */}
                    <div className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] lg:col-span-6 lg:border-b-0 lg:border-r">
                      {project.previewImage ? (
                        <img
                          src={project.previewImage}
                          alt={project.previewAlt ?? project.title}
                          loading="lazy"
                          className="aspect-video h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                        />
                      ) : (
                        <div className="flex aspect-video h-full items-center justify-center">
                          <Layers className="h-10 w-10 text-[var(--text-muted)]" />
                        </div>
                      )}

                      {/* Hover Feature Reveal Overlay (Desktop) */}
                      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D1CFC0]">
                          Key Highlights
                        </span>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.features.slice(0, 4).map((feat) => (
                            <span
                              key={feat}
                              className="rounded border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[11px] text-white/90"
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="text-[var(--accent-readable)]">
                              PROJECT {project.number}
                            </span>
                            <span className="text-[var(--text-muted)]">/</span>
                            <span className="text-[var(--text-secondary)]">
                              {project.category}
                            </span>
                          </div>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent-readable)]">
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-[1.75rem]">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {project.shortDescription}
                        </p>

                        {/* Compact Feature List */}
                        <div className="mt-5">
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                            Core Capabilities
                          </span>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.features.slice(0, 5).map((feat) => (
                              <span
                                key={feat}
                                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                              >
                                {feat}
                              </span>
                            ))}
                            {project.features.length > 5 && (
                              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs text-[var(--accent-readable)]">
                                +{project.features.length - 5} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[var(--border-strong)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div
                        className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-text-on)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
