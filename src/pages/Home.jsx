import { Link } from 'react-router-dom';
import Button from '../components/Button/Button';
import CaseCard from '../components/CaseCard/CaseCard';
import CompactCaseLink from '../components/CompactCaseLink/CompactCaseLink';
import Reveal from '../components/Reveal/Reveal';
import Seo from '../components/Seo/Seo';
import { getPrimaryCases, getSecondaryCases } from '../data/cases';
import { site } from '../data/site';

function Home() {
  const primary = getPrimaryCases();
  const secondary = getSecondaryCases();

  return (
    <>
      <Seo />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-atmosphere" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pb-28 sm:pt-24">
          <Reveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent m-0">
              {site.positioning.eyebrow}
            </p>
            <h1 className="font-display max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-text-primary sm:text-6xl md:text-7xl m-0 text-balance">
              {site.positioning.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-text-secondary sm:text-xl m-0">
              {site.positioning.subhead}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button label="View selected work" to="/work" variant="primary" />
              <Button label="Resume" to="/resume" variant="secondary" />
            </div>
          </Reveal>

          <Reveal delay={120} className="mt-16 sm:mt-20">
            <div className="relative overflow-hidden bg-slate-900 aspect-[16/10] sm:aspect-[21/9]">
              <img
                src="/cases/greenely-history/cover.webp"
                alt="Greenely battery history visualization — selected work preview"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-400">
                  Selected proof · Greenely
                </p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white m-0 max-w-xl">
                  Making battery behavior understandable for non-experts
                </p>
                <Link
                  to="/work/greenely-history-graph"
                  className="mt-4 inline-flex text-sm font-medium text-stone-100 underline-offset-4 hover:underline"
                >
                  Read the case study
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface-elevated/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
                  Selected work
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0">
                  Two proofs of process and craft
                </h2>
                <p className="mt-3 max-w-xl text-text-secondary m-0">
                  Deep case studies first. Academic and supporting work sits secondary.
                </p>
              </div>
              <Button label="All work" to="/work" variant="ghost" />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {primary.map((caseItem, index) => (
              <CaseCard key={caseItem.slug} caseItem={caseItem} featured={index === 0} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
            What I do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0 max-w-2xl text-balance">
            Broad UX/UI capability across the product design process
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
          {site.approach.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <p className="font-mono text-xs text-accent m-0 mb-3">0{index + 1}</p>
              <h3 className="font-display text-xl font-semibold m-0 mb-3">{item.title}</h3>
              <p className="text-text-secondary m-0 max-w-md">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface-muted/50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
              Currently
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0">
              {site.currentRole.title} · {site.currentRole.company}
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-text-secondary m-0">{site.currentRole.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button label="Read role details" to="/work/st1-energy-transition" variant="secondary" />
              <Button label="View resume" to="/resume" variant="ghost" />
            </div>
          </Reveal>
        </div>
      </section>

      {secondary.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
              Also in the archive
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight m-0 mb-4">
              Supporting and earlier work
            </h2>
            <p className="text-text-secondary m-0 mb-8 max-w-xl">
              Kept visible, not elevated to primary proof.
            </p>
          </Reveal>
          <div>
            {secondary.map((caseItem) => (
              <CompactCaseLink key={caseItem.slug} caseItem={caseItem} />
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-border bg-surface-inverse text-text-inverse">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0 text-balance">
              Looking for clear, accessible UX/UI?
            </h2>
            <p className="mt-4 max-w-xl text-text-inverse-muted m-0">
              I bring research, interface craft, and accessibility into the same product process — with developers and stakeholders, not around them.
            </p>
          </div>
          <Button label="Get in touch" to="/contact" variant="inverse" />
        </div>
      </section>
    </>
  );
}

export default Home;
