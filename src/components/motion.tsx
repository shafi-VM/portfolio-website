import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

// Fades and lifts its children into place the first time they scroll into view.
export const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

// Each word rises from behind a mask, one after another.
export const MaskText = ({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  onView = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  onView?: boolean;
}) => {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const trigger = onView
    ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
    : { animate: 'show' };

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial={reduce ? false : 'hidden'}
      {...trigger}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%' },
              show: { y: '0%', transition: { duration: 1, ease: EASE } },
            }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

// A rule that draws itself from left to right.
export const Rule = ({ className = '', delay = 0 }: { className?: string; delay?: number }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`origin-left ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay, ease: EASE }}
    />
  );
};

// Numbered section heading: "02  Open source", sitting on a heavy rule.
export const SectionFlag = ({ n, title, aside }: { n: string; title: string; aside?: ReactNode }) => (
  <div>
    <Rule className="h-[2px] bg-ink/85" />
    <div className="flex items-baseline justify-between gap-4 pt-3">
      <h2 className="flex items-baseline gap-4">
        <span className="label text-press">{n}</span>
        <span className="font-display text-3xl sm:text-4xl">{title}</span>
      </h2>
      {aside}
    </div>
  </div>
);
