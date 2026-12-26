import { portfolioData } from '../data/portfolio';
import { MaskText, Reveal } from './motion';

const facts = [
  { value: '590 of 637', label: 'backend commits on QORRO, an AI platform for U.S. banks' },
  { value: '14', label: 'bug fixes merged into Medusa, Cal.com, CockroachDB and others' },
  { value: '24M rows', label: 'in a PostgreSQL backfill I rebuilt so it finishes and can restart' },
];

const FrontPage = () => {
  const { personal } = portfolioData;

  return (
    <section id="front" className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-14">
      <Reveal delay={1.1}>
        <p className="label text-press">Backend engineer · Hyderabad · Open to full-time, contract or freelance</p>
      </Reveal>
      <h2 className="text-balance mt-5 max-w-5xl font-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
        <MaskText
          text="I build multi-tenant backends, the data pipelines that feed them, and the AI on top."
          onView={false}
          delay={1.2}
          stagger={0.045}
        />
      </h2>
      <Reveal delay={1.7}>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl">
          Main backend engineer on QORRO at Samyama.ai. In my spare time I fix bugs in open-source projects.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={`mailto:${personal.email}`} data-cursor="Write" className="label bg-ink px-6 py-3.5 text-paper transition-colors hover:bg-press">
            Email me
          </a>
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="PDF"
            className="label border border-ink px-6 py-3.5 transition-colors hover:border-press hover:text-press"
          >
            Résumé
          </a>
        </div>
      </Reveal>

      <dl className="mt-16 grid gap-8 border-t border-ink/20 pt-8 sm:grid-cols-3">
        {facts.map((f, i) => (
          <Reveal key={f.value} delay={0.1 * i}>
            <dt className="font-display text-5xl leading-none">{f.value}</dt>
            <dd className="mt-3 leading-snug text-ink/70">{f.label}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
};

export default FrontPage;
