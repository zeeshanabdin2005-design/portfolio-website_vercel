import {
  Atom,
  Binary,
  Blocks,
  Box,
  Braces,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Laptop,
  Layout,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';

const skillIconMap: Record<string, typeof CodeIconFallback> = {
  java: Coffee,
  python: Terminal,
  javascript: Braces,
  dsa: Binary,
  oop: Blocks,
  dbms: Database,
  os: Cpu,
  network: Network,
  html: FileCode2,
  css: Palette,
  react: Atom,
  flask: Server,
  api: Webhook,
  mysql: HardDrive,
  mongodb: Box,
  firebase: Flame,
  git: GitBranch,
  github: Github,
  vscode: Laptop,
  colab: Sparkles,
};

const CodeIconFallback = Layout;

const categoryIconMap: Record<string, typeof Globe> = {
  programming: Braces,
  'cs-core': Cpu,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Terminal,
};

export function Skills() {
  const { skillCategories } = portfolioData;

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 / Capabilities"
          title="My Technical Arsenal."
          description="Languages, core computer science foundations, full-stack frameworks, and developer tools I work with—without arbitrary percentage bars."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIdx) => {
            const CategoryIcon = categoryIconMap[category.id] ?? Globe;
            return (
              <Reveal key={category.id} delay={catIdx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-readable)]">
                        0{catIdx + 1}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent-readable)]">
                      <CategoryIcon className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {category.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = skillIconMap[skill.iconKey] ?? CodeIconFallback;
                      return (
                        <div
                          key={`${category.id}-${skill.name}`}
                          className="group/item inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)]/60"
                        >
                          <SkillIcon className="h-3.5 w-3.5 text-[var(--accent-readable)]" />
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
