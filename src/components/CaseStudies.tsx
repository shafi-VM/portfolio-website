import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionFlag } from './motion';
import type { CaseStudyDiagram } from '../types/portfolio';

// Each diagram is a left-to-right flow of columns; stacks vertically on small screens.
const diagrams: Record<CaseStudyDiagram, { caption: string; columns: string[][] }> = {
  tenancy: {
    caption: 'Fig. 1. Requests are routed to one database per bank; Postgres enforces row access inside it.',
    columns: [
      ['Request', 'Signed-in user'],
      ['Control plane', 'Which bank? Which database?'],
      ['Bank A database', 'Bank B database', 'Bank C database'],
      ['~75 RLS policies each', 'App role cannot bypass', 'CI check vs. schema'],
    ],
  },
  backfill: {
    caption: 'Fig. 2. Small committed windows over a partial index; a failed window is retried, not the whole job.',
    columns: [
      ['24M rows', 'Split into date windows'],
      ['Partial index', '4.3M rows that need labels'],
      ['Update one window', 'Skip rows already correct'],
      ['Commit', 'On failure: reconnect, retry'],
    ],
  },
  llm: {
    caption: 'Fig. 3. Every model call goes through one client, which owns retries, limits and logging.',
    columns: [
      ['17 call sites', 'Batch jobs', 'Pre-warm per org'],
      ['Shared LLM client', 'Backoff on rate limits', 'Per-org quotas', 'Token + latency log'],
      ['OpenAI', 'Anthropic', 'Gemini'],
    ],
  },
  guide: {
    caption: 'Fig. 4. The model gets scores and context, never personal data.',
    columns: [
      ['Customer record', 'Recommendation scores'],
      ['Context layer', 'Strip PII, round money'],
      ['LLM', 'No names or account numbers'],
      ['Guide in Salesforce', 'One-page PDF'],
    ],
  },
};

const Diagram = ({ kind }: { kind: CaseStudyDiagram }) => {
  const { caption, columns } = diagrams[kind];
  return (
    <figure className="my-6 border-y border-ink/20 py-5">
      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {columns.map((col, i) => (
          <div key={col[0]} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className="self-center font-mono text-ink/50">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
            <div className="flex-1 space-y-1.5">
              {col.map((box, j) => (
                <div
                  key={box}
                  className={`border px-3 py-2 text-center font-mono text-xs leading-snug ${
                    j === 0 ? 'border-ink/80 font-semibold' : 'border-ink/25 text-ink/75'
                  }`}
                >
                  {box}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-serif text-sm italic text-ink/65">{caption}</figcaption>
    </figure>
  );
};

const CaseStudies = () => {
  const { caseStudies } = portfolioData;
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="case-studies" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionFlag n="01" title="Selected work" aside={<span className="label hidden text-ink/55 sm:inline">Click a story to read it</span>} />

      <div className="mt-4 divide-y divide-ink/15">
        {caseStudies.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <Reveal key={s.id} delay={0.08 * i}>
              <article id={s.id} className="scroll-mt-6 py-7">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? 'Close' : 'Read'}
                  className="group flex w-full items-start justify-between gap-6 text-left"
                >
                  <div>
                    <p className="label text-press">
                      No. {i + 1} · {s.kicker}
                    </p>
                    <h3 className="text-balance mt-3 font-display text-3xl leading-[1.08] transition-colors duration-300 group-hover:text-press sm:text-[2.6rem]">
                      {s.headline}
                    </h3>
                    <p className="mt-2 font-serif text-lg italic leading-snug text-ink/65">{s.dek}</p>
                  </div>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="mt-1 font-display text-4xl leading-none text-ink/60"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="text-pretty max-w-3xl pt-7 text-lg leading-relaxed">
                        <h4 className="label text-ink/55">The problem</h4>
                        <p className="mt-1">{s.problem}</p>
                        <Diagram kind={s.diagram} />
                        <h4 className="label text-ink/55">What I built</h4>
                        <ul className="mt-2 space-y-2">
                          {s.approach.map((step) => (
                            <li key={step} className="relative pl-5 before:absolute before:left-0 before:top-[0.55em] before:text-[10px] before:text-press before:content-['■']">
                              {step}
                            </li>
                          ))}
                        </ul>
                        <h4 className="label mt-6 text-ink/55">Result</h4>
                        <p className="mt-1 font-semibold">{s.result}</p>
                        <p className="mt-4 text-[15px] text-ink/70">
                          <span className="label mr-2 text-ink/55">My part</span>
                          {s.myRole}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default CaseStudies;
