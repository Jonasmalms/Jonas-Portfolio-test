import { Link, useParams } from 'react-router-dom';
import CaseToc from '../components/CaseToc/CaseToc';
import ImageGallery from '../components/ImageGallery/ImageGallery';
import ReadingProgress from '../components/ReadingProgress/ReadingProgress';
import Reveal from '../components/Reveal/Reveal';
import Section, { BulletList, Prose } from '../components/Section/Section';
import Seo from '../components/Seo/Seo';
import TagList from '../components/TagList/TagList';
import { getCaseBySlug, getPrimaryCases, getWorkCases } from '../data/cases';

function MetaItem({ label, value }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.14em] text-text-secondary m-0">{label}</dt>
      <dd className="mt-2 text-sm text-text-primary m-0">{value}</dd>
    </div>
  );
}

function CaseHeader({ caseItem, eyebrow }) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:pt-16">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
            {eyebrow}
          </p>
          <h1 className="font-display max-w-4xl text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight m-0 text-balance">
            {caseItem.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-text-secondary m-0">{caseItem.summary}</p>
          <div className="mt-6">
            <TagList tags={caseItem.tags} />
          </div>
        </Reveal>
      </div>

      <Reveal delay={100} className="mt-10 sm:mt-14">
        <div className="mx-auto max-w-6xl px-5 pb-0">
          <div className="overflow-hidden bg-slate-900 ring-1 ring-border">
            <img
              src={caseItem.heroImage}
              alt=""
              className="block w-full h-auto max-h-[82vh] object-cover object-top"
            />
          </div>
        </div>
      </Reveal>
    </header>
  );
}

function BriefGrid({ brief }) {
  if (!brief) return null;
  return (
    <Section id="brief" wide eyebrow="Brief" title="What a recruiter should know in 30 seconds" className="!pt-0">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { label: 'What I did', value: brief.did },
          { label: 'What changed', value: brief.changed },
          { label: 'How we knew', value: brief.measured },
        ].map((item) => (
          <Reveal key={item.label}>
            <div className="border border-border bg-surface-elevated p-5 h-full">
              <p className="text-xs uppercase tracking-[0.14em] text-accent m-0">{item.label}</p>
              <p className="mt-3 text-text-primary m-0 leading-relaxed">{item.value}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function InsightActions({ pairs }) {
  if (!pairs?.length) return null;
  return (
    <Section id="insights" wide eyebrow="Insight → decision" title="Evidence that changed the design">
      <div className="grid grid-cols-1 gap-4">
        {pairs.map((pair, index) => (
          <Reveal key={pair.insight} delay={index * 50}>
            <div className="grid grid-cols-1 gap-4 border border-border bg-surface-elevated p-5 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-text-secondary m-0">Insight</p>
                <p className="mt-2 text-text-primary m-0 font-medium">{pair.insight}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-accent m-0">Decision</p>
                <p className="mt-2 text-text-secondary m-0">{pair.action}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ContinueReading({ others }) {
  if (!others.length) return null;
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-2xl font-semibold m-0 mb-8">Continue reading</h2>
        <ul className="list-none m-0 p-0 grid gap-4 sm:grid-cols-2">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/work/${item.slug}`}
                className="block border border-border bg-surface-elevated p-5 no-underline text-inherit hover:border-accent transition-colors"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-accent m-0">{item.client}</p>
                <p className="mt-2 font-display text-xl font-semibold m-0">{item.shortTitle}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ExperienceProfile({ caseItem }) {
  const exp = caseItem.experience;

  return (
    <article>
      <Seo title={caseItem.shortTitle || caseItem.title} description={caseItem.summary} />
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pt-12 sm:pt-16 pb-12">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
              Current experience · {caseItem.year}
            </p>
            <h1 className="font-display max-w-4xl text-4xl sm:text-5xl font-semibold tracking-tight m-0 text-balance">
              {caseItem.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-text-secondary m-0">{caseItem.summary}</p>
            <div className="mt-6">
              <TagList tags={caseItem.tags} />
            </div>
          </Reveal>
        </div>
      </header>

      <Section wide className="!pb-8">
        <Reveal>
          <dl className="grid grid-cols-1 gap-8 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <MetaItem label="Role" value={caseItem.meta.role} />
            <MetaItem label="Team" value={caseItem.meta.team} />
            <MetaItem label="Timeline" value={caseItem.meta.timeline} />
            <MetaItem label="Context" value={caseItem.meta.platform} />
          </dl>
        </Reveal>
      </Section>

      <Section eyebrow="About the company" title="Where I work">
        <Reveal>
          <Prose>
            <p>{exp.companyIntro}</p>
          </Prose>
        </Reveal>
      </Section>

      <Section eyebrow="Responsibilities" title="What I contribute" className="bg-surface-muted/70">
        <Reveal>
          <BulletList items={exp.responsibilities} />
        </Reveal>
      </Section>

      <Section eyebrow="Methods" title="How I work in the product design process">
        <Reveal>
          <BulletList items={exp.methods} />
        </Reveal>
      </Section>

      <Section eyebrow="Confidentiality" title="What is not shown here" className="bg-surface-inverse text-text-inverse">
        <Reveal>
          <p className="text-text-inverse-muted m-0 max-w-2xl text-lg leading-relaxed">{exp.note}</p>
        </Reveal>
      </Section>

      <Section wide>
        <Reveal>
          <p className="text-sm text-text-secondary m-0 mb-6">
            For detailed process and outcomes, see public case studies from Greenely.
          </p>
          <Link to="/work" className="text-accent font-medium">
            Back to work
          </Link>
        </Reveal>
      </Section>
    </article>
  );
}

/** Supporting / academic work — short scan, not the full 14-section essay. */
function CompactCaseStudy({ caseItem, others }) {
  const s = caseItem.sections;
  const tocItems = [
    caseItem.brief ? { id: 'brief', label: 'Brief' } : null,
    caseItem.insightActions?.length ? { id: 'insights', label: 'Insights' } : null,
    caseItem.images?.length ? { id: 'visuals', label: 'Visuals' } : null,
    { id: 'approach', label: 'Approach' },
    { id: 'results', label: 'Results' },
  ].filter(Boolean);

  return (
    <article>
      <Seo title={caseItem.shortTitle || caseItem.title} description={caseItem.summary} />
      <ReadingProgress />
      <CaseHeader
        caseItem={caseItem}
        eyebrow={`${caseItem.client} · ${caseItem.year} · ${caseItem.status} · Supporting`}
      />

      <Section wide className="!pb-6 !pt-12">
        <Reveal>
          <dl className="grid grid-cols-1 gap-8 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <MetaItem label="Role" value={caseItem.meta.role} />
            <MetaItem label="Team" value={caseItem.meta.team} />
            <MetaItem label="Timeline" value={caseItem.meta.timeline} />
            <MetaItem label="Platform" value={caseItem.meta.platform} />
          </dl>
        </Reveal>
      </Section>

      <BriefGrid brief={caseItem.brief} />
      <CaseToc items={tocItems} />
      <InsightActions pairs={caseItem.insightActions} />

      {caseItem.images?.length > 0 && (
        <Section id="visuals" wide eyebrow="Visuals" title="Artifact" className="bg-surface-muted/40">
          <Reveal>
            <ImageGallery images={caseItem.images} layout="stack" />
          </Reveal>
        </Section>
      )}

      <Section id="approach" wide eyebrow="Approach" title="Problem, role, and decisions">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-lg font-semibold m-0 mb-3">Problem</h3>
            <Prose>
              <p>{s.problem}</p>
            </Prose>
            <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">What I owned</h3>
            <Prose>
              <p>{s.roleDetail}</p>
            </Prose>
          </Reveal>
          <Reveal delay={80}>
            <h3 className="font-display text-lg font-semibold m-0 mb-4">Key decisions</h3>
            <ul className="list-none m-0 p-0 space-y-4">
              {s.decisions.map((d) => (
                <li key={d.title} className="border border-border bg-surface-elevated p-4">
                  <p className="font-medium text-text-primary m-0">{d.title}</p>
                  <p className="mt-1 text-text-secondary m-0 text-sm">{d.why}</p>
                </li>
              ))}
            </ul>
            {s.accessibility?.length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">Accessibility</h3>
                <BulletList items={s.accessibility} />
              </>
            )}
          </Reveal>
        </div>
      </Section>

      <Section id="results" eyebrow="Results" title="Outcome" className="bg-surface-muted/70">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {s.results.map((result) => (
              <div key={result.label} className="border border-border bg-surface-elevated p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-text-secondary m-0">{result.label}</p>
                <p className="mt-2 text-text-primary m-0 font-medium">{result.value}</p>
              </div>
            ))}
          </div>
          <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-10">Reflection</h3>
          <dl className="space-y-4 m-0">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-accent m-0">Lesson</dt>
              <dd className="mt-2 text-text-secondary m-0">{s.reflection.lesson}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-accent m-0">What I would improve</dt>
              <dd className="mt-2 text-text-secondary m-0">{s.reflection.redesignToday}</dd>
            </div>
          </dl>
        </Reveal>
      </Section>

      <ContinueReading others={others} />
    </article>
  );
}

function PrimaryCaseStudy({ caseItem, others }) {
  const s = caseItem.sections;

  const tocItems = [
    caseItem.brief ? { id: 'brief', label: 'Brief' } : null,
    caseItem.insightActions?.length ? { id: 'insights', label: 'Insights' } : null,
    { id: 'decisions', label: 'Decisions' },
    caseItem.images?.length ? { id: 'visuals', label: 'Visuals' } : null,
    s.accessibility?.length ? { id: 'accessibility', label: 'A11y' } : null,
    { id: 'results', label: 'Results' },
    { id: 'reflection', label: 'Reflection' },
    { id: 'deep-dive', label: 'Deep dive' },
  ].filter(Boolean);

  return (
    <article>
      <Seo title={caseItem.shortTitle || caseItem.title} description={caseItem.summary} />
      <ReadingProgress />
      <CaseHeader
        caseItem={caseItem}
        eyebrow={`${caseItem.client} · ${caseItem.year} · ${caseItem.status}`}
      />

      <Section wide className="!pb-6 !pt-12">
        <Reveal>
          <dl className="grid grid-cols-1 gap-8 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <MetaItem label="Role" value={caseItem.meta.role} />
            <MetaItem label="Team" value={caseItem.meta.team} />
            <MetaItem label="Timeline" value={caseItem.meta.timeline} />
            <MetaItem label="Platform" value={caseItem.meta.platform} />
          </dl>
        </Reveal>
      </Section>

      <BriefGrid brief={caseItem.brief} />
      <CaseToc items={tocItems} />
      <InsightActions pairs={caseItem.insightActions} />

      <Section id="decisions" wide eyebrow="Decisions" title="Why we chose what we chose">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {s.decisions.map((d, index) => (
            <Reveal key={d.title} delay={index * 40}>
              <div className="border border-border bg-surface-elevated p-5 h-full">
                <p className="font-mono text-xs text-accent m-0 mb-2">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="font-medium text-text-primary m-0 text-lg">{d.title}</p>
                <p className="mt-2 text-text-secondary m-0">{d.why}</p>
              </div>
            </Reveal>
          ))}
        </div>
        {s.tradeoffs?.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {s.tradeoffs.map((t) => (
              <Reveal key={t.choice}>
                <div className="border-l-2 border-border pl-4">
                  <p className="text-xs uppercase tracking-[0.12em] text-text-secondary m-0">{t.choice}</p>
                  <p className="mt-2 font-medium text-text-primary m-0">{t.decision}</p>
                  <p className="mt-1 text-sm text-text-secondary m-0">{t.rationale}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      {caseItem.images?.length > 0 && (
        <Section
          id="visuals"
          wide
          eyebrow="Visuals"
          title="The work, annotated"
          className="bg-surface-muted/40"
        >
          <Reveal>
            <ImageGallery images={caseItem.images} layout="stack" />
          </Reveal>
        </Section>
      )}

      {s.accessibility?.length > 0 && (
        <Section
          id="accessibility"
          eyebrow="Accessibility"
          title="Inclusive decisions"
          className="bg-surface-inverse text-text-inverse"
        >
          <Reveal>
            <ul className="list-none m-0 p-0 space-y-4">
              {s.accessibility.map((item) => (
                <li key={item} className="relative pl-5 text-text-inverse-muted">
                  <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      )}

      <Section id="results" eyebrow="Results" title="What changed" className="bg-surface-muted/70">
        <Reveal>
          <Prose>
            <p>{s.validation}</p>
          </Prose>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {s.results.map((result) => (
              <div key={result.label} className="border border-border bg-surface-elevated p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-text-secondary m-0">{result.label}</p>
                <p className="mt-2 text-text-primary m-0 font-medium">{result.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold m-0 mb-3">Business impact</h3>
              <Prose>
                <p>{s.businessImpact}</p>
              </Prose>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold m-0 mb-3">User impact</h3>
              <Prose>
                <p>{s.userImpact}</p>
              </Prose>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section id="reflection" eyebrow="Reflection" title="What I would tell a hiring manager honestly">
        <Reveal>
          <dl className="space-y-6 m-0">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-accent m-0">Biggest surprise</dt>
              <dd className="mt-2 text-text-secondary m-0">{s.reflection.biggestSurprise}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-accent m-0">Biggest mistake</dt>
              <dd className="mt-2 text-text-secondary m-0">{s.reflection.biggestMistake}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-accent m-0">Lesson</dt>
              <dd className="mt-2 text-text-secondary m-0">{s.reflection.lesson}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-accent m-0">What I would improve today</dt>
              <dd className="mt-2 text-text-secondary m-0">{s.reflection.redesignToday}</dd>
            </div>
          </dl>
        </Reveal>
      </Section>

      <div id="deep-dive" className="scroll-mt-32 border-t border-border">
        <Section wide eyebrow="Deep dive" title="Context, research, and collaboration" className="!pb-6">
          <Reveal>
            <p className="text-text-secondary m-0 max-w-2xl">
              Full process detail for readers who want the long arc. Scan sections above cover the hiring signal.
            </p>
          </Reveal>
        </Section>

        <Section eyebrow="Context" title="Where this work lived" className="!pt-0">
          <Reveal>
            <Prose>
              <p>{s.context}</p>
            </Prose>
          </Reveal>
        </Section>

        <Section eyebrow="Problem" title="The tension we had to resolve" className="bg-surface-muted/70">
          <Reveal>
            <Prose>
              <p>{s.problem}</p>
            </Prose>
          </Reveal>
        </Section>

        <Section wide eyebrow="Goals & constraints" title="What success required">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <Reveal>
              <h3 className="font-display text-lg font-semibold m-0 mb-4">Business</h3>
              <BulletList items={s.businessGoals} />
            </Reveal>
            <Reveal delay={60}>
              <h3 className="font-display text-lg font-semibold m-0 mb-4">Users</h3>
              <BulletList items={s.userGoals} />
            </Reveal>
            <Reveal delay={120}>
              <h3 className="font-display text-lg font-semibold m-0 mb-4">Constraints</h3>
              <BulletList items={s.constraints} />
            </Reveal>
          </div>
        </Section>

        <Section eyebrow="Role" title="What I owned">
          <Reveal>
            <Prose>
              <p>{s.roleDetail}</p>
            </Prose>
          </Reveal>
        </Section>

        <Section wide eyebrow="Research" title="What we asked, learned, and unlearned" className="bg-surface-muted/70">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <h3 className="font-display text-lg font-semibold m-0 mb-3">Guiding questions</h3>
              <BulletList items={s.research.questions} />
              <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">Methods</h3>
              <BulletList items={s.research.methods} />
            </Reveal>
            <Reveal delay={80}>
              <div className="border-l-2 border-accent pl-5">
                <h3 className="font-display text-lg font-semibold m-0 mb-3">What surprised us</h3>
                <p className="text-text-secondary m-0 mb-6">{s.research.whatSurprised}</p>
                <h3 className="font-display text-lg font-semibold m-0 mb-3">Assumptions that were wrong</h3>
                <p className="text-text-secondary m-0">{s.research.wrongAssumptions}</p>
              </div>
            </Reveal>
          </div>
        </Section>

        {s.insights?.length > 0 && (
          <Section wide eyebrow="Quotes" title="Voice of the user">
            <div className="grid grid-cols-1 gap-6">
              {s.insights.map((insight, index) => (
                <Reveal key={insight.quote} delay={index * 60}>
                  <blockquote className="m-0 border border-border bg-surface-elevated p-6 sm:p-8">
                    <p className="font-display text-xl sm:text-2xl font-medium text-text-primary m-0">
                      “{insight.quote}”
                    </p>
                    <p className="mt-4 mb-0 text-text-secondary">{insight.implication}</p>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        <Section wide eyebrow="Strategy" title="Principles, bets, and how the work moved">
          <Reveal>
            <h3 className="font-display text-lg font-semibold m-0 mb-3">Principles</h3>
            <BulletList items={s.principles} />
            <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">Opportunity areas</h3>
            <BulletList items={s.opportunities} />
            <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">Product strategy</h3>
            <Prose>
              <p>{s.strategy}</p>
            </Prose>
            {s.hypotheses?.length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">Hypotheses</h3>
                <BulletList items={s.hypotheses} />
              </>
            )}
            <h3 className="font-display text-lg font-semibold m-0 mb-3 mt-8">Exploration</h3>
            <Prose>
              <p>{s.exploration}</p>
              <p>{s.iterations}</p>
            </Prose>
          </Reveal>
        </Section>

        <Section wide eyebrow="Collaboration" title="How the team shipped" className="bg-surface-muted/70">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <Reveal>
              <h3 className="font-display text-lg font-semibold m-0 mb-3">Collaboration</h3>
              <Prose>
                <p>{s.collaboration}</p>
              </Prose>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="font-display text-lg font-semibold m-0 mb-3">Engineering</h3>
              <Prose>
                <p>{s.engineering}</p>
              </Prose>
            </Reveal>
          </div>
        </Section>
      </div>

      <ContinueReading others={others} />
    </article>
  );
}

function CaseDetail() {
  const { slug } = useParams();
  const caseItem = getCaseBySlug(slug);

  if (!caseItem) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold m-0">Case not found</h1>
        <p className="mt-4 text-text-secondary">
          The project may have moved.{' '}
          <Link to="/work" className="text-accent">
            Back to work
          </Link>
        </p>
      </div>
    );
  }

  if (caseItem.kind === 'experience') {
    return <ExperienceProfile caseItem={caseItem} />;
  }

  const others = getPrimaryCases()
    .filter((c) => c.slug !== caseItem.slug)
    .concat(getWorkCases().filter((c) => c.tier === 'secondary' && c.slug !== caseItem.slug))
    .slice(0, 2);

  if (caseItem.tier === 'secondary') {
    return <CompactCaseStudy caseItem={caseItem} others={others} />;
  }

  return <PrimaryCaseStudy caseItem={caseItem} others={others} />;
}

export default CaseDetail;
