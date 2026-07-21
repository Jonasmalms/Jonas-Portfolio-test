import CaseCard from '../components/CaseCard/CaseCard';
import CompactCaseLink from '../components/CompactCaseLink/CompactCaseLink';
import Reveal from '../components/Reveal/Reveal';
import Seo from '../components/Seo/Seo';
import { getPrimaryCases, getSecondaryCases } from '../data/cases';
import { site } from '../data/site';
import Button from '../components/Button/Button';

function Work() {
  const primary = getPrimaryCases();
  const secondary = getSecondaryCases();

  return (
    <>
      <Seo
        title="Work"
        description="Selected UX/UI case studies — research-led battery UX, data visualization, onboarding, and accessibility-minded product design."
      />
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:pt-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">Work</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight m-0 max-w-3xl text-balance">
            Selected case studies
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-text-secondary m-0">
            Primary proofs first. Supporting work is listed compactly. St1 stays as experience — not a fabricated case.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold m-0 mb-8">Primary</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-14">
          {primary.map((caseItem, index) => (
            <CaseCard key={caseItem.slug} caseItem={caseItem} featured index={index} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold m-0 mb-3">Current experience</h2>
            <p className="max-w-2xl text-text-secondary m-0 mb-6">
              <strong className="text-text-primary font-semibold">{site.currentRole.title}</strong> at{' '}
              {site.currentRole.company}. Responsibilities and methods — not confidential project narratives.
            </p>
            <Button label="View St1 experience" to="/work/st1-energy-transition" variant="secondary" />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 pb-20">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold m-0 mb-2">Supporting & earlier</h2>
          <p className="text-text-secondary m-0 mb-6 max-w-xl">
            Listed for completeness — not weighted equally with primary proofs.
          </p>
        </Reveal>
        <div>
          {secondary.map((caseItem) => (
            <CompactCaseLink key={caseItem.slug} caseItem={caseItem} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Work;
