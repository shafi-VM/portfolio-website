import { useEffect, useState } from 'react';

const getInitialTheme = (): 'light' | 'dark' =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light';

// Day / night edition switch. index.html applies the saved theme before first paint.
const ThemeToggle = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      className="label hover:text-press"
      aria-label={`Switch to ${theme === 'dark' ? 'day' : 'night'} edition`}
    >
      {theme === 'dark' ? 'Day edition' : 'Night edition'}
    </button>
  );
};

export default ThemeToggle;
