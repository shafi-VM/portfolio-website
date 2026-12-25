import { portfolioData } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

const sections = [
  { href: '#front', label: 'Front page' },
  { href: '#case-studies', label: 'Case studies' },
  { href: '#fixes', label: 'Fixes' },
  { href: '#work', label: 'Work' },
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

      <div className="mt-3 border-y-[3px] border-double border-ink/90 py-5 text-center sm:py-7">
        <h1 className="text-balance font-serif text-[2.6rem] font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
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
