import { portfolioData } from '../data/portfolio';
import { Reveal, SectionFlag } from './motion';

const MERGED_PRS_URL = 'https://github.com/search?q=author%3Ashafi-VM+is%3Apr+is%3Amerged&type=pullrequests';

// Four fixes from different projects; the rest are one click away.
const SHOWN = [172083, 29984, 15886, 29685];

const Fixes = () => {
  const shown = SHOWN.map((n) => portfolioData.openSource.find((pr) => pr.prNumber === n)).filter((pr) => pr !== undefined);

  return (
    <section id="fixes" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionFlag
        n="02"
        title="Open source"
        aside={
          <a href={MERGED_PRS_URL} target="_blank" rel="noopener noreferrer" className="label link" data-cursor="All 14">
            All 14 on GitHub
          </a>
        }
      />
      <Reveal>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
          14 of my bug fixes have been merged into open-source projects. Four of them:
        </p>
      </Reveal>

      <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
        {shown.map((pr, i) => (
          <Reveal key={pr.id} delay={0.08 * (i % 2)}>
            <li className="border-t border-ink/15 py-6">
              <a href={pr.prUrl} target="_blank" rel="noopener noreferrer" className="group block" data-cursor="Open">
                <p className="label flex flex-wrap gap-x-3 text-ink/55">
                  <span className="text-press">{pr.repo}</span>
                  <span>#{pr.prNumber}</span>
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug transition-colors duration-300 group-hover:text-press">
                  {pr.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/70">{pr.description}</p>
              </a>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
};

export default Fixes;
