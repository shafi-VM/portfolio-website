import { portfolioData } from '../data/portfolio';
import { Reveal, SectionFlag } from './motion';

// Shown in this order. Tutorials and forks are left off on purpose.
const SHOWN = ['Argus', 'Olive', 'Multiplayer Tic-Tac-Toe', 'Analytics Engine', 'Verifast NewsBot', 'Smart Bookmarks'];

const Projects = () => {
  const { projects, personal } = portfolioData;
  const shown = SHOWN.map((t) => projects.find((p) => p.title === t)).filter((p) => p !== undefined);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <SectionFlag
        n="03"
        title="Projects"
        aside={
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="label link" data-cursor="GitHub">
            GitHub
          </a>
        }
      />

      <ul className="mt-8 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={0.07 * (i % 3)} className="flex">
            <li className="flex w-full flex-col border-t border-ink/15 py-6">
              <h3 className="font-display text-[1.75rem] leading-tight">{p.title}</h3>
              <p className="font-serif italic text-ink/60">{p.tagline}</p>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/75">{p.description}</p>
              <p className="label mt-4 text-ink/50">{p.technologies.slice(0, 4).join(' · ')}</p>
              <p className="label mt-3 flex gap-5">
                {p.githubLink && (
                  <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="link" data-cursor="Code">
                    Code
                  </a>
                )}
                {p.liveLink && (
                  <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link" data-cursor="Live">
                    Live demo
                  </a>
                )}
              </p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
