import { portfolioData } from '../data/portfolio';

// Shown in this order. Tutorials and forks are left off on purpose.
const SHOWN = ['Argus', 'Olive', 'Multiplayer Tic-Tac-Toe', 'Analytics Engine', 'Verifast NewsBot', 'Smart Bookmarks'];

const Projects = () => {
  const { projects, personal } = portfolioData;
  const shown = SHOWN.map((t) => projects.find((p) => p.title === t)).filter((p) => p !== undefined);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="section-flag">
        <h2 className="label text-sm">Projects</h2>
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className="label link">
          GitHub →
        </a>
      </div>

      <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id} className="flex flex-col border-t border-ink/20 py-4">
            <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
            <p className="font-serif italic text-ink/65">{p.tagline}</p>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/80">{p.description}</p>
            <p className="label mt-3 text-ink/55">{p.technologies.slice(0, 4).join(' · ')}</p>
            <p className="label mt-2 flex gap-4">
              {p.githubLink && (
                <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="link">
                  Code
                </a>
              )}
              {p.liveLink && (
                <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link">
                  Live demo
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
