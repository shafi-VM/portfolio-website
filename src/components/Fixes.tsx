import { portfolioData } from '../data/portfolio';

const MERGED_PRS_URL = 'https://github.com/search?q=author%3Ashafi-VM+is%3Apr+is%3Amerged&type=pullrequests';

// Four fixes from different projects; the rest are one click away.
const SHOWN = [172083, 29984, 15886, 29685];

const Fixes = () => {
  const shown = SHOWN.map((n) => portfolioData.openSource.find((pr) => pr.prNumber === n)).filter((pr) => pr !== undefined);

  return (
    <section id="fixes" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="section-flag">
        <h2 className="label text-sm">Open source</h2>
        <a href={MERGED_PRS_URL} target="_blank" rel="noopener noreferrer" className="label link">
          All 14 on GitHub →
        </a>
      </div>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">
        14 of my bug fixes have been merged into open-source projects. Four of them:
      </p>

      <ol className="mt-6 grid gap-x-10 md:grid-cols-2">
        {shown.map((pr) => (
          <li key={pr.id} className="border-t border-ink/20 py-4">
            <a href={pr.prUrl} target="_blank" rel="noopener noreferrer" className="group block">
              <p className="label flex flex-wrap gap-x-3 text-ink/60">
                <span className="text-press">{pr.repo}</span>
                <span>#{pr.prNumber}</span>
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold leading-snug group-hover:text-press">{pr.title}</h3>
              <p className="mt-1 leading-relaxed text-ink/75">{pr.description}</p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Fixes;
