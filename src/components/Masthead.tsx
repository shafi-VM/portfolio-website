import { portfolioData } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

const sections = [
  { href: '#case-studies', label: 'Selected work' },
  { href: '#fixes', label: 'Open source' },
  { href: '#projects', label: 'Projects' },
  { href: '#work', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const Masthead = () => {
  const { personal, edition } = portfolioData;

  return (
    <header className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <div className="label flex items-center justify-between gap-4 text-ink/70">
        <span>
          {edition} <span className="hidden sm:inline">· {personal.location}</span>
        </span>
        <span className="flex items-center gap-5">
          <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-press">
            Résumé (PDF)
          </a>
          <ThemeToggle />
        </span>
      </div>

      <div className="mt-3 border-y-[3px] border-double border-ink/90 py-4 text-center sm:py-5">
        <h1 className="text-balance font-serif text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
          <span className="font-normal italic">The</span> Shafi Ahmed Changelog
        </h1>
        <p className="label mt-4 text-ink/70">Backend engineering, written up · Hyderabad, India</p>
      </div>

      <nav aria-label="Sections" className="border-b border-ink/20">
        <ul className="label flex gap-5 overflow-x-auto py-2.5 sm:justify-center sm:gap-8">
          {sections.map((s) => (
            <li key={s.href} className="shrink-0">
              <a href={s.href} className="hover:text-press">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Masthead;
