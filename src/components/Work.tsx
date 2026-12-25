import { portfolioData } from '../data/portfolio';

const Work = () => {
  const { experience, education, stack, languages, projects } = portfolioData;
  const sideProjects = projects.filter((p) => p.category !== 'Professional');

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="section-flag">
        <h2 className="label text-sm">Work</h2>
        <span className="label text-ink/60">Jobs, side projects, tools</span>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Employment */}
        <div className="lg:col-span-7">
          {experience.map((job) => (
            <article key={job.id}>
              <p className="label text-ink/60">
                {job.period} · {job.location}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold">
                {job.role},{' '}
                <a href={job.companyUrl} target="_blank" rel="noopener noreferrer" className="link">
                  {job.company}
                </a>
              </h3>
              <p className="mt-2 text-lg leading-relaxed">{job.description}</p>
              <ul className="mt-3 space-y-2.5 leading-relaxed">
                {job.highlights.map((h) => (
                  <li key={h} className="border-l border-ink/25 pl-3">
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="mt-8 border-t border-ink/20 pt-4">
            {education.map((e) => (
              <p key={e.id} className="leading-relaxed">
                <span className="label mr-2 text-ink/60">Education</span>
                {e.degree}, {e.institution} ({e.period}{e.gpa ? `, GPA ${e.gpa}` : ''})
              </p>
            ))}
          </div>
        </div>

        {/* Side projects + tools */}
        <div className="lg:col-span-5 lg:border-l lg:border-ink/20 lg:pl-8">
          <h3 className="label text-ink/60">Side projects</h3>
          <ul className="mt-2">
            {sideProjects.map((p) => (
              <li key={p.id} className="border-t border-ink/20 py-3">
                <p className="font-serif text-xl font-semibold">{p.title}</p>
                {p.tagline && <p className="font-serif italic text-ink/65">{p.tagline}</p>}
                <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{p.description}</p>
                <p className="label mt-1.5 flex flex-wrap gap-x-4 text-ink/60">
                  <span>{p.technologies.slice(0, 4).join(' · ')}</span>
                  {p.githubLink && (
                    <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="link">
                      Code
                    </a>
                  )}
                  {p.liveLink && (
                    <a href={p.liveLink} target="_blank" rel="noopener noreferrer" className="link">
                      Live
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>

          <h3 className="label mt-8 text-ink/60">Tools I use</h3>
          <dl className="mt-2 text-[15px]">
            {stack.map((s) => (
              <div key={s.layer} className="grid grid-cols-[8.5rem_1fr] gap-3 border-t border-ink/20 py-2">
                <dt className="label pt-0.5 text-ink/60">{s.layer}</dt>
                <dd>{s.items.join(', ')}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[8.5rem_1fr] gap-3 border-t border-ink/20 py-2">
              <dt className="label pt-0.5 text-ink/60">Languages</dt>
              <dd>{languages.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Work;
