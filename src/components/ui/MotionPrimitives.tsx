import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal wrapper respecting prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, y = 16, className = '' }: RevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Consistent editorial section header with monospace eyebrow tag.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-readable)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}

/**
 * Brief, refined page-entry transition that yields immediately if reduced motion is enabled.
 */
export function PageLoader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 650);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141414] text-[#E8E3DA]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="font-display text-3xl font-bold tracking-tight">
              ZA<span className="text-[#D1CFC0]">.</span>
            </div>
            <div className="h-0.5 w-28 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                className="h-full w-full bg-[#D1CFC0]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Non-intrusive custom pointer follower rendered strictly on fine-pointer desktops.
 */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setHoveringInteractive(interactive);
    };

    const handleLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reduced]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x - (hoveringInteractive ? 16 : 8),
        y: pos.y - (hoveringInteractive ? 16 : 8),
        width: hoveringInteractive ? 32 : 16,
        height: hoveringInteractive ? 32 : 16,
        opacity: pos.x < 0 ? 0 : hoveringInteractive ? 0.55 : 0.35,
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 35, mass: 0.3 }}
      className="pointer-events-none fixed left-0 top-0 z-40 rounded-full border border-[var(--accent)] bg-[var(--accent)]/10"
    />
  );
}

/**
 * Floating back-to-top button revealed after scrolling past the hero.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)]/90 text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-readable)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
