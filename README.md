# Shafi Ahmed | Portfolio

My portfolio, laid out like a newspaper: a front page of real fixes and case studies,
then the full write-ups, merged open-source PRs, and work history.

Live: https://shafi-ahmed-portfolio.vercel.app

## Design

- Serif headlines (Newsreader), monospace datelines (JetBrains Mono), newsprint background
- Day and night editions (follows the system setting, remembers a manual choice)
- No loaders, animation library or splash screen: content is there on first paint
- Responsive: columns collapse to a single column on phones

## Sections

- **Front page**: lead case study, two open-source fixes, quick facts
- **Case studies**: problem, diagram, what I built and result, at the design level only
- **Fixes**: merged upstream PRs, linking to the full list on GitHub
- **Work**: experience, side projects, tools
- **Contact**: email, GitHub, LinkedIn, résumé

## Tech Stack

React 19 · TypeScript · Vite · Tailwind CSS

## Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```

Requires Node.js 20.10+ (developed on Node 22).

## Project Structure

```
public/
├── favicon.svg
└── Shafi_Ahmed_Resume.pdf      # self-hosted résumé
src/
├── components/                 # Masthead, FrontPage, CaseStudies, Fixes, Work,
│                               # Colophon, ThemeToggle
├── data/portfolio.ts           # all site content (single source of truth)
├── types/portfolio.ts          # content types
├── App.tsx
└── index.css                   # theme variables + global styles
```

## Customization

All content lives in **`src/data/portfolio.ts`** — personal info, experience, education, skills,
projects, and open-source contributions. Theme colors are CSS variables in `src/index.css`
(`:root` for light, `.dark` for dark) and mapped to Tailwind tokens in `tailwind.config.js`.

## Color Palette

| Token   | Light                | Dark                 |
| ------- | -------------------- | -------------------- |
| Accent  | `#d97757` coral      | `#e99170` coral      |
| Text    | `#2a2a2a`            | `#eae9e4`            |
| Surface | `#ffffff`            | `#1c1c20`            |
| Bg      | `#f5f5f0` paper      | `#101012` near-black |

## Deployment

Optimized for **Vercel** / **Netlify** (root-path deploys). The résumé link is root-relative
(`/Shafi_Ahmed_Resume.pdf`); for a GitHub Pages *project* path, set Vite's `base` accordingly.

## Author

**Shafi Ahmed** — Backend & AI Engineer
- GitHub: [@shafi-VM](https://github.com/shafi-VM) · earlier work: [@ita004](https://github.com/ita004)
- LinkedIn: [shafi-ah01](https://www.linkedin.com/in/shafi-ah01/)
- Email: shfahmd001@gmail.com

## License

MIT
