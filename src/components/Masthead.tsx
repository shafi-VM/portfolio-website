import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';
import { MaskText, Rule } from './motion';

const sections = [
  { href: '#case-studies', label: 'Selected work' },
  { href: '#fixes', label: 'Open source' },
  { href: '#projects', label: 'Projects' },
  { href: '#work', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const now = new Date();
const weekday = now.toLocaleDateString('en-GB', { weekday: 'long' });
const dayMonth = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
const EASE = [0.22, 1, 0.36, 1] as const;

const Masthead = () => {
  const { personal } = portfolioData;
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.8, delay } };

  return (
    <header className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
      {/* Top strip */}
      <motion.div {...fade(0.1)} className="label flex items-center justify-between gap-4 pb-2 text-ink/75">
        <span>{personal.location}</span>
        <span className="flex items-center gap-5">
          <span className="hidden font-semibold text-ink sm:inline">The Changelog</span>
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-press" data-cursor="PDF">
            Résumé
          </a>
          <ThemeToggle />
        </span>
      </motion.div>
      <Rule className="h-px bg-ink/85" />
      <Rule className="mt-[3px] h-px bg-ink/85" delay={0.05} />

      {/* Nameplate: inverted block, opens from the middle, then the name rises in */}
      <motion.div
        className="mt-5 overflow-hidden bg-ink text-paper [container-type:inline-size]"
        initial={reduce ? false : { clipPath: 'inset(0 50% 0 50%)' }}
        animate={{ clipPath: 'inset(0 0% 0 0%)' }}
        transition={{ duration: 1, delay: 0.15, ease: EASE }}
      >
        <h1 className="-mb-[0.07em] whitespace-nowrap pt-[0.2em] text-center font-display text-[11.6cqi] uppercase leading-none tracking-[0.01em]">
          <MaskText text="Shafi Ahmed" onView={false} delay={0.55} stagger={0.1} />
        </h1>
      </motion.div>

      {/* Date row */}
      <Rule className="mt-3 h-px bg-ink/60" delay={0.4} />
      <motion.div {...fade(0.9)} className="label grid grid-cols-2 py-2.5 text-ink/80 sm:grid-cols-3">
        <span>
          {weekday}, {dayMonth}
        </span>
        <span className="hidden text-center sm:inline">Backend engineering, written up</span>
        <span className="text-right">Edition {now.getFullYear()}</span>
      </motion.div>
      <Rule className="h-px bg-ink/60" delay={0.5} />

      <motion.nav {...fade(1.05)} aria-label="Sections" className="border-b border-ink/15">
        <ul className="label flex gap-6 overflow-x-auto py-3 sm:justify-center sm:gap-10">
          {sections.map((s) => (
            <li key={s.href} className="shrink-0">
              <a href={s.href} className="hover:text-press">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.nav>
    </header>
  );
};

export default Masthead;
