import Button from '../components/Button/Button';
import Reveal from '../components/Reveal/Reveal';
import Seo from '../components/Seo/Seo';
import { resume } from '../data/resume';
import { site } from '../data/site';

function Resume() {
  return (
    <>
      <Seo title="Resume" description={resume.summary} />
      <section className="mx-auto max-w-3xl px-5 pb-20 pt-14 sm:pt-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">Resume</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight m-0">{resume.name}</h1>
          <p className="mt-3 text-lg text-text-secondary m-0">{resume.headline}</p>
          <p className="mt-2 text-sm text-text-secondary m-0">
            {resume.location} ·{' '}
            <a href={`mailto:${resume.email}`} className="text-accent no-underline hover:underline">
              {resume.email}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button label="Email me" href={`mailto:${site.email}`} variant="primary" />
            <Button label="Print / Save PDF" variant="secondary" onClick={() => window.print()} />
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="font-display text-2xl font-semibold m-0 mb-4">Summary</h2>
          <p className="text-text-secondary m-0 leading-relaxed">{resume.summary}</p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-display text-2xl font-semibold m-0 mb-8">Experience</h2>
          <ol className="list-none m-0 p-0 space-y-10">
            {resume.experience.map((job) => (
              <li key={`${job.company}-${job.role}`} className="border-t border-border pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold m-0">{job.role}</h3>
                  <p className="text-sm text-text-secondary m-0">{job.period}</p>
                </div>
                <p className="mt-1 text-sm font-medium text-accent m-0">
                  {job.company} · {job.location}
                </p>
                <ul className="mt-4 mb-0 list-none p-0 space-y-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="relative pl-4 text-text-secondary">
                      <span className="absolute left-0 top-2.5 h-1 w-1 rounded-full bg-slate-500" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Reveal>

        {resume.education?.length > 0 && (
          <Reveal className="mt-14">
            <h2 className="font-display text-2xl font-semibold m-0 mb-4">Education</h2>
            {resume.education.map((ed) => (
              <div key={ed.school} className="border-t border-border pt-6">
                <p className="font-medium m-0">{ed.school}</p>
                <p className="text-text-secondary m-0 mt-1">{ed.detail}</p>
                <p className="text-sm text-text-secondary m-0 mt-1">{ed.period}</p>
              </div>
            ))}
          </Reveal>
        )}

        <Reveal className="mt-14">
          <h2 className="font-display text-2xl font-semibold m-0 mb-6">Skills</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {Object.entries(resume.skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="text-xs uppercase tracking-[0.14em] text-text-secondary m-0 mb-3">{group}</h3>
                <ul className="list-none m-0 p-0 space-y-2">
                  {items.map((item) => (
                    <li key={item} className="text-text-primary">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}

export default Resume;
