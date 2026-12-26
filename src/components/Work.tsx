import { portfolioData } from '../data/portfolio';
import { Reveal, SectionFlag } from './motion';

const jobLines = [
  'QORRO (Sep 2025 to now): main backend engineer on an AI platform for U.S. banks. FastAPI, PostgreSQL, pgvector, GCP.',
  'Data on QORRO: BigQuery bronze, silver and gold pipelines (a Share of Wallet lane, HELOC and refinance eligibility), and loaders into Postgres that refuse a mixed or wrongly keyed run instead of loading it.',
  'AutoHive (May to Sep 2025): payments backend in Spring Boot, with Razorpay webhooks, refunds and reconciliation.',
  'Service Gateway (Jul 2024 to May 2025): auth, rate limiting and billing in Go; ported about 12 Python services to Go.',
];

const Work = () => {
  const { experience, education } = portfolioData;
  const job = experience[0];

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionFlag n="04" title="Experience" />

      <Reveal className="mt-8 max-w-3xl">
        <div>
          <p className="label text-ink/60">{job.period}</p>
          <h3 className="mt-2 font-display text-3xl leading-tight">
            {job.role},{' '}
            <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="link">
              {job.company}
            </a>
          </h3>
          <ul className="mt-4 space-y-3 leading-relaxed">
            {jobLines.map((l) => (
              <li key={l} className="border-l border-ink/25 pl-3">
                {l}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-ink/75">
            <span className="label mr-2 text-ink/60">Stack</span>
            Python, Go, SQL, PostgreSQL, BigQuery, FastAPI, pgvector, Redis, Docker, GCP
          </p>
          {education.map((e) => (
            <p key={e.id} className="mt-2 leading-relaxed text-ink/75">
              <span className="label mr-2 text-ink/60">Education</span>
              {e.degree}, {e.institution}, {e.period}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default Work;
