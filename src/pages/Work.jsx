import CaseCard from '../components/CaseCard/CaseCard';
import Reveal from '../components/Reveal/Reveal';
import Seo from '../components/Seo/Seo';
import { getSortedCases } from '../data/cases';

function Work() {
  const cases = getSortedCases();

  return (
    <>
      <Seo
        title="Work"
        description="Selected product design case studies — energy systems, research-led battery UX, data visualization, onboarding, and accessibility."
      />
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:pt-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">Work</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight m-0 max-w-3xl text-balance">
            Selected case studies
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-text-secondary m-0">
            Deep narratives first. Confidential St1 work is marked clearly. Metrics that cannot be shared are labeled as placeholders — never invented.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14">
          {cases.map((caseItem, index) => (
            <CaseCard
              key={caseItem.slug}
              caseItem={caseItem}
              featured={index === 0}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Work;
