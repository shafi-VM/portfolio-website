import { portfolioData } from '../data/portfolio';

const facts = [
  { value: '590 of 637', label: 'backend commits on QORRO, an AI platform for U.S. banks' },
  { value: '14', label: 'bug fixes merged into Medusa, Cal.com, CockroachDB and others' },
  { value: '24M rows', label: 'in a PostgreSQL backfill I rebuilt so it finishes and can restart' },
];

const FrontPage = () => {
  const { personal } = portfolioData;

  return (
    <section id="front" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="label text-press">Backend engineer · Hyderabad · Open to remote</p>
      <h2 className="text-balance mt-4 max-w-4xl font-serif text-4xl font-bold leading-[1.08] sm:text-6xl">
        I build multi-tenant backends, the data pipelines that feed them, and the AI on top.
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75 sm:text-xl">
        Main backend engineer on QORRO at Samyama.ai. In my spare time I fix bugs in open-source projects.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={`mailto:${personal.email}`}
          className="label bg-ink px-5 py-3 text-paper hover:bg-press"
        >
          Email me
        </a>
        <a
          href={personal.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="label border border-ink px-5 py-3 hover:border-press hover:text-press"
        >
          Résumé (PDF)
        </a>
      </div>

      <dl className="mt-12 grid gap-6 border-t border-ink/20 pt-6 sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.value}>
            <dt className="font-serif text-3xl font-bold">{f.value}</dt>
            <dd className="mt-1 leading-snug text-ink/70">{f.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default FrontPage;
