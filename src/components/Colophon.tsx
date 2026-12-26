import { portfolioData } from '../data/portfolio';
import { MaskText, Rule } from './motion';

const Colophon = () => {
  const { personal } = portfolioData;

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6">
      <Rule className="h-px bg-ink/80" />
      <Rule className="mt-[3px] h-px bg-ink/80" delay={0.1} />
      <div className="pt-14 text-center">
        <p className="label text-ink/60">Letters to the editor</p>
        <p className="text-balance mx-auto mt-4 max-w-3xl font-display text-5xl leading-[1.02] sm:text-7xl">
          <MaskText text="Hiring for backend or AI engineering? Write to me." stagger={0.05} />
        </p>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink/70">
          Full-time, contract or freelance. Remote, hybrid or on-site, and happy to relocate.
        </p>
        <a href={`mailto:${personal.email}`} data-cursor="Write" className="link mt-4 inline-block font-serif text-xl">
          {personal.email}
        </a>
        <p className="label mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-press">
            GitHub
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-press">
            LinkedIn
          </a>
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-press">
            Résumé (PDF)
          </a>
        </p>
      </div>
      <p className="label mt-10 text-center text-ink/45">
        Set in Instrument Serif, Newsreader and JetBrains Mono · Built with React and Tailwind · © {new Date().getFullYear()}{' '}
        {personal.name}
      </p>
    </footer>
  );
};

export default Colophon;
