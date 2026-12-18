import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ExternalLink, Github, Leaf, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-readable)]">
                  <span>PROJECT {project.number}</span>
                  <span className="text-[var(--text-muted)]">/</span>
                  <span className="text-[var(--text-secondary)]">{project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview Visual */}
            {project.previewImage && (
              <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src={project.previewImage}
                  alt={project.previewAlt ?? project.title}
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}

            {/* Overview */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Overview
              </h4>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.fullDescription}
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Key Features
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-readable)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Supported Crops (Project 01) */}
            {project.supportedCrops && project.supportedCrops.length > 0 && (
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <Leaf className="h-3.5 w-3.5 text-[var(--accent-readable)]" />
                  <span>Supported Crops</span>
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.supportedCrops.map((crop) => (
                    <span
                      key={crop}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text-on)] transition-opacity hover:opacity-90"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              )}
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              ) : (
                !project.isPlaceholder && (
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Live demo link can be added via liveDemoUrl in src/data/portfolio.ts
                  </span>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
