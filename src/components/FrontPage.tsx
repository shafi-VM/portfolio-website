import { portfolioData } from '../data/portfolio';

const MERGED_PRS_URL = 'https://github.com/search?q=author%3Ashafi-VM+is%3Apr+is%3Amerged&type=pullrequests';

const FrontPage = () => {
  const { personal, caseStudies, openSource } = portfolioData;
  const [lead, ...others] = caseStudies;
  const cockroach = openSource.find((pr) => pr.repo.startsWith('cockroachdb'));
  const paypal = openSource.find((pr) => pr.prNumber === 29984);

  return (
    <section id="front" className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12">
      {/* Lead story */}
      <article className="lg:col-span-6 lg:border-r lg:border-ink/20 lg:pr-8">
        <p className="label text-press">{lead.kicker}</p>
        <h2 className="text-balance mt-2 font-serif text-4xl font-bold leading-[1.05] sm:text-5xl">
          <a href={`#${lead.id}`} className="hover:text-press">
            {lead.headline}
          </a>
        </h2>
        <p className="mt-3 font-serif text-xl italic leading-snug text-ink/75">{lead.dek}</p>
        <p className="label mt-4 text-ink/60">By {personal.name}</p>
        <p className="text-pretty mt-4 text-lg leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85]">
          {lead.problem}
        </p>
        <p className="mt-3 text-lg leading-relaxed">{lead.result}</p>
        <a href={`#${lead.id}`} className="label link mt-4 inline-block">
          Read the case study →
        </a>
      </article>

      {/* Second column: open-source fixes */}
      <div className="space-y-6 lg:col-span-3 lg:border-r lg:border-ink/20 lg:pr-8">
        {paypal && (
          <article>
            <p className="label text-press">Open source · Cal.com</p>
            <h3 className="text-balance mt-1.5 font-serif text-2xl font-bold leading-tight">
              <a href={paypal.prUrl} target="_blank" rel="noopener noreferrer" className="hover:text-press">
                A ¥10,000 booking was charged ¥100. The fix is merged
              </a>
            </h3>
            <p className="mt-2 leading-relaxed text-ink/80">
              {paypal.description} I fixed it for PayPal, then found and fixed the same bug in HitPay.
            </p>
          </article>
        )}
        {cockroach && (
          <article className="border-t border-ink/20 pt-5">
            <p className="label text-press">Open source · CockroachDB</p>
            <h3 className="text-balance mt-1.5 font-serif text-2xl font-bold leading-tight">
              <a href={cockroach.prUrl} target="_blank" rel="noopener noreferrer" className="hover:text-press">
                A query optimizer rule that silently dropped rows
              </a>
            </h3>
            <p className="mt-2 leading-relaxed text-ink/80">{cockroach.description}</p>
          </article>
        )}
        <article className="border-t border-ink/20 pt-5">
          <p className="label text-press">Also inside</p>
          <ul className="mt-2 space-y-2 font-serif text-lg leading-snug">
            {others.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-press">
                  {s.headline}
                </a>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* Sidebar: quick facts */}
      <aside className="lg:col-span-3">
        <div className="bg-tint p-5">
          <p className="label border-b border-ink/30 pb-2">At a glance</p>
          <dl className="mt-3 space-y-3 text-[15px] leading-snug">
            <div>
              <dt className="label text-ink/60">Role</dt>
              <dd>Software Developer, Samyama.ai. Main backend author of QORRO.</dd>
            </div>
            <div>
              <dt className="label text-ink/60">Stack</dt>
              <dd>Python, Go, PostgreSQL, FastAPI, pgvector, GCP</dd>
            </div>
            <div>
              <dt className="label text-ink/60">Open source</dt>
              <dd>
                <a href={MERGED_PRS_URL} target="_blank" rel="noopener noreferrer" className="link">
                  14 merged PRs
                </a>{' '}
                in Medusa, Cal.com, CockroachDB, Cognee and Gitea
              </dd>
            </div>
            <div>
              <dt className="label text-ink/60">Looking for</dt>
              <dd>Remote backend and AI engineering roles</dd>
            </div>
          </dl>
          <div className="mt-5 space-y-2 border-t border-ink/30 pt-4">
            <a href={`mailto:${personal.email}`} className="link block break-all">
              {personal.email}
            </a>
            <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="link block">
              Résumé (PDF)
            </a>
          </div>
        </div>
        <div className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink/80">
          {personal.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </aside>
    </section>
  );
};

export default FrontPage;
