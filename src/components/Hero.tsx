import { useState, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Hero() {
  const reduced = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const { personal, hero } = portfolioData;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * 18, y: ny * 14 });
  };

  const resetPointer = () => setPointerOffset({ x: 0, y: 0 });

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative flex min-h-dvh items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle architectural grid & ambient gradient */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_50%_35%,black_25%,transparent_75%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={reduced ? undefined : { x: pointerOffset.x * 1.4, y: pointerOffset.y * 1.4 }}
        transition={{ type: 'spring', stiffness: 120, damping: 24 }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-full max-w-[720px] -translate-x-1/2 rounded-full bg-[var(--accent)]/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Availability Status */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {hero.availability.active && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {hero.availability.label}
              </span>
            </motion.div>

            {/* Greeting Label */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent-readable)] sm:text-sm"
            >
              {hero.greeting}
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {hero.headlineLines[0]}
              <br />
              <span className="text-[var(--text-secondary)]">
                {hero.headlineLines[1]}
              </span>
            </motion.h1>

            {/* Secondary Tagline */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-4 font-mono text-xs tracking-wide text-[var(--text-muted)] sm:text-sm"
            >
              // {hero.altTagline}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {hero.description}
            </motion.p>

            {/* Role Pills */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {hero.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            {/* CTAs & Social Links */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-text-on)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={hero.resumeUrl}
                download="Zeeshan_Abdin_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-readable)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${personal.socials.email}`}
                  aria-label="Send Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Technical Visual / Editable Profile Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={
                reduced
                  ? { opacity: 1, y: 0 }
                  : {
                      opacity: 1,
                      y: 0,
                      x: pointerOffset.x * -0.45,
                      rotateX: pointerOffset.y * -0.15,
                      rotateY: pointerOffset.x * 0.15,
                    }
              }
              transition={{ duration: 0.45, delay: 0.2 }}
              className="relative rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  engineer.profile.ts
                </span>
              </div>

              {/* Monogram / Swappable Portrait Placeholder */}
              <div className="mt-5 flex items-center gap-4">
                <div
                  className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] font-display text-xl font-bold text-[var(--text-primary)]"
                  title="Replace with profile photo if desired"
                >
                  <span>ZA</span>
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-md border border-[var(--bg-card)] bg-[var(--accent)] text-[var(--accent-text-on)]">
                    <Cpu className="h-3 w-3" />
                  </span>
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg font-semibold text-[var(--text-primary)]">
                    {personal.name}
                  </h2>
                  <p className="truncate text-sm text-[var(--text-secondary)]">
                    {personal.profession}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
                    LNCT Bhopal · RGPV
                  </p>
                </div>
              </div>

              {/* Structured Spec Block */}
              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono text-xs leading-relaxed">
                <div className="flex items-center gap-2 text-[var(--text-muted)]">
                  <Terminal className="h-3.5 w-3.5 text-[var(--accent-readable)]" />
                  <span>core_specifications</span>
                </div>
                <pre className="mt-2.5 overflow-x-auto text-[var(--text-secondary)]">
                  <code>{`const developer = {
  degree: "B.Tech CSE (AI & ML)",
  primaryLang: "Java",
  focus: ["DSA", "AI/ML", "Full-Stack"],
  mindset: "Build. Measure. Iterate."
};`}</code>
                </pre>
              </div>

              {/* Subtle Floating Technical Tags */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                <span>stack: Java · Python · React · TS</span>
                <span className="text-[var(--accent-readable)]">ready_to_collaborate</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Scroll</span>
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[var(--border-strong)] p-1">
              <ArrowDown className="h-3 w-3 text-[var(--accent-readable)] transition-transform duration-300 group-hover:translate-y-1" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
