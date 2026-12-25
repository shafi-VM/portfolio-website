import { portfolioData } from '../data/portfolio';

const Colophon = () => {
  const { personal } = portfolioData;

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6">
      <div className="border-t-[3px] border-double border-ink/90 pt-8 text-center">
        <p className="label text-ink/60">Letters to the editor</p>
        <p className="text-balance mx-auto mt-3 max-w-2xl font-serif text-3xl font-bold leading-tight sm:text-4xl">
          Hiring for backend or AI engineering? Write to me.
        </p>
        <a href={`mailto:${personal.email}`} className="link mt-4 inline-block font-serif text-xl">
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
        Set in Newsreader and JetBrains Mono · Built with React and Tailwind · © {new Date().getFullYear()}{' '}
        {personal.name}
      </p>
    </footer>
  );
};

export default Colophon;
