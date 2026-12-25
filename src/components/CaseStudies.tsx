import { portfolioData } from '../data/portfolio';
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
  llm: {
    caption: 'Fig. 2. Every model call goes through one client, which owns retries, limits and logging.',
    columns: [
      ['17 call sites', 'Batch jobs', 'Pre-warm per org'],
      ['Shared LLM client', 'Backoff on rate limits', 'Per-org quotas', 'Token + latency log'],
      ['OpenAI', 'Anthropic', 'Gemini'],
    ],
  },
  guide: {
    caption: 'Fig. 3. The model gets scores and context, never personal data.',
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

  return (
    <section id="case-studies" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="section-flag">
        <h2 className="label text-sm">Case studies</h2>
        <span className="label text-ink/60">Work on QORRO, described at the design level</span>
      </div>

      <div className="mt-6 divide-y divide-ink/20">
        {caseStudies.map((s, i) => (
          <article key={s.id} id={s.id} className="scroll-mt-6 py-10 first:pt-4">
            <div className="grid gap-8 lg:grid-cols-12">
              <header className="lg:col-span-4">
                <p className="label text-press">
                  No. {i + 1} · {s.kicker}
                </p>
                <h3 className="text-balance mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">{s.headline}</h3>
                <p className="mt-3 font-serif text-lg italic leading-snug text-ink/75">{s.dek}</p>
                <p className="mt-4 border-l-2 border-press pl-3 text-[15px] leading-snug text-ink/80">
                  <span className="label block text-ink/60">My part</span>
                  {s.myRole}
                </p>
              </header>

              <div className="text-pretty text-lg leading-relaxed lg:col-span-8">
                <h4 className="label text-ink/60">The problem</h4>
                <p className="mt-1">{s.problem}</p>
                <Diagram kind={s.diagram} />
                <h4 className="label text-ink/60">What I built</h4>
                <ul className="mt-2 space-y-2">
                  {s.approach.map((step) => (
                    <li key={step} className="relative pl-5 before:absolute before:left-0 before:text-press before:content-['■'] before:text-[10px] before:top-[0.55em]">
                      {step}
                    </li>
                  ))}
                </ul>
                <h4 className="label mt-6 text-ink/60">Result</h4>
                <p className="mt-1 font-semibold">{s.result}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
