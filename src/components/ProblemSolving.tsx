import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Coffee,
  Play,
  RotateCcw,
  SkipForward,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';

const SORTED_ARRAY = [4, 11, 18, 23, 31, 42, 56, 68, 79, 91];
const TARGET_VALUE = 56;

interface SearchStep {
  low: number;
  high: number;
  mid: number;
  found: boolean;
  note: string;
}

function buildBinarySearchSteps(arr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) {
      steps.push({
        low,
        high,
        mid,
        found: true,
        note: `arr[${mid}] == ${target} -> Target located in O(log n).`,
      });
      break;
    } else if (arr[mid] < target) {
      steps.push({
        low,
        high,
        mid,
        found: false,
        note: `arr[${mid}] (${arr[mid]}) < ${target} -> Shift low = ${mid + 1}.`,
      });
      low = mid + 1;
    } else {
      steps.push({
        low,
        high,
        mid,
        found: false,
        note: `arr[${mid}] (${arr[mid]}) > ${target} -> Shift high = ${mid - 1}.`,
      });
      high = mid - 1;
    }
  }
  return steps;
}

const SEARCH_STEPS = buildBinarySearchSteps(SORTED_ARRAY, TARGET_VALUE);

export function ProblemSolving() {
  const { dsa } = portfolioData;
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentStep = SEARCH_STEPS[stepIdx];

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= SEARCH_STEPS.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, SEARCH_STEPS.length - 1));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx]);

  const handleStep = () => {
    setIsPlaying(false);
    setStepIdx((prev) => (prev + 1) % SEARCH_STEPS.length);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  return (
    <section
      id="dsa"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Problem Solving"
          title={dsa.heading}
          description="Building algorithmic intuition in Java—focusing on time-space trade-offs, clean invariants, and structured problem decomposition."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left Column: Java Core + Topics */}
          <div className="space-y-6 lg:col-span-6">
            <Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Primary Language
                    </span>
                    <Coffee className="h-4 w-4 text-[var(--accent-readable)]" />
                  </div>
                  <p className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {dsa.primaryLanguage}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Collections, OOP & clean iterative/recursive patterns
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Core Focus
                    </span>
                    <Code2 className="h-4 w-4 text-[var(--accent-readable)]" />
                  </div>
                  <p className="mt-2 font-display text-lg font-semibold leading-snug text-[var(--text-primary)]">
                    {dsa.coreFocus}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Core Topics & Patterns
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {dsa.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent-readable)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Coding Platform Links */}
            <Reveal delay={0.12}>
              <div className="grid gap-3 sm:grid-cols-3">
                {dsa.profiles.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {profile.platform}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-readable)]" />
                    </div>
                    <p className="mt-2 truncate font-mono text-xs text-[var(--accent-readable)]">
                      {profile.handle}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {profile.note}
                    </p>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Algorithm Trace Visualizer */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[var(--accent-readable)]" />
                    <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                      Interactive Trace: BinarySearch.java
                    </span>
                  </div>
                  <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    target = {TARGET_VALUE}
                  </span>
                </div>

                {/* Array Visualization */}
                <div className="mt-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                    <span>
                      Step {stepIdx + 1} / {SEARCH_STEPS.length}
                    </span>
                    <span>
                      low={currentStep.low} · mid={currentStep.mid} · high=
                      {currentStep.high}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
                    {SORTED_ARRAY.map((val, idx) => {
                      const inRange = idx >= currentStep.low && idx <= currentStep.high;
                      const isMid = idx === currentStep.mid;
                      return (
                        <div
                          key={val}
                          className={`flex flex-col items-center rounded-lg border py-2.5 font-mono transition-colors duration-200 ${
                            isMid && currentStep.found
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-text-on)] font-bold'
                              : isMid
                                ? 'border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--accent-readable)] font-semibold'
                                : inRange
                                  ? 'border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] opacity-45'
                          }`}
                        >
                          <span className="text-xs">{val}</span>
                          <span className="mt-1 text-[9px] opacity-75">[{idx}]</span>
                        </div>
                      );
                    })}
                  </div>

                  <p
                    aria-live="polite"
                    className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {currentStep.note}
                  </p>
                </div>

                {/* Clean Java Snippet */}
                <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  <pre className="overflow-x-auto">
                    <code>{`int binarySearch(int[] nums, int target) {
  int low = 0, high = nums.length - 1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`}</code>
                  </pre>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx >= SEARCH_STEPS.length - 1) setStepIdx(0);
                    setIsPlaying((prev) => !prev);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-text-on)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>{isPlaying ? 'Pause' : 'Play Trace'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleStep}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  <span>Step</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
