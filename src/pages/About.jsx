import Button from '../components/Button/Button';
import Reveal from '../components/Reveal/Reveal';
import Seo from '../components/Seo/Seo';
import { site } from '../data/site';
import { resume } from '../data/resume';

function About() {
  return (
    <>
      <Seo
        title="About"
        description="Jonas Malm is a Stockholm-based product designer focused on energy systems, decision-dense flows, research, and accessibility."
      />
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="overflow-hidden bg-slate-900">
              <img
                src="/about/portrait.webp"
                alt="Portrait of Jonas Malm"
                className="block w-full h-auto object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">About</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight m-0 text-balance">
              Clarity is the product.
            </h1>
            <div className="mt-6 space-y-4 text-lg text-text-secondary">
              <p className="m-0">
                I’m a product designer in Stockholm drawn to problems that demand clarity: data-heavy views,
                decision-dense flows, and onboardings where every word and step matters.
              </p>
              <p className="m-0">
                Recent work sits in <strong className="text-text-primary font-semibold">energy and sustainability</strong> —
                visualizing charging and discharging so non-experts understand it in seconds, and guiding new users
                through configuration without losing them along the way.
              </p>
              <p className="m-0">
                I work end-to-end: research and hypotheses → information architecture and interaction → prototypes →
                measurement in production.
              </p>
              <p className="m-0">
                Six years as a Music Designer at Royal Streaming shaped the method: start with the goal and feeling,
                establish constraints, iterate quickly, validate in the real world — and translate “feels right” into
                outcomes you can defend.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button label="View resume" to="/resume" variant="primary" />
              <Button label="Contact" to="/contact" variant="secondary" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface-muted/60">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold m-0 mb-10">I believe in</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {resume.beliefs.map((belief, index) => (
              <Reveal key={belief} delay={index * 60}>
                <p className="font-mono text-xs text-accent m-0 mb-2">0{index + 1}</p>
                <p className="text-text-primary m-0 text-lg">{belief}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
            Systems thinking
          </p>
          <h2 className="font-display text-3xl font-semibold m-0 mb-4 max-w-2xl text-balance">
            Components, tokens, and handover that survive contact with engineering
          </h2>
          <p className="text-text-secondary m-0 max-w-2xl">
            I design with variants, states, and naming that scale — not one-off frames. Spacing, typography,
            and color roles are treated as a system so accessibility and consistency travel with the product.
            On this portfolio, the same discipline shows up as semantic tokens, reusable UI primitives, and
            case narratives that document constraints engineers actually have to negotiate.
          </p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              title: 'Tokens → components',
              body: 'Primitive and semantic color, type, and spacing mapped into UI that can evolve without drift.',
            },
            {
              title: 'States, not screenshots',
              body: 'Selected, empty, error, loading, and accessible alternatives are part of the design — not leftovers.',
            },
            {
              title: 'Docs that save time',
              body: 'Clear naming and rationale so engineering does not reverse-engineer intent from pixels alone.',
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <h3 className="font-display text-lg font-semibold m-0 mb-2">{item.title}</h3>
              <p className="text-text-secondary m-0 text-sm leading-relaxed">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold m-0 mb-4">Beyond the screen</h2>
            <p className="text-text-secondary m-0 max-w-md">
              When I’m not designing, I shoot analog photos and play in two indie bands. Music and photography keep
              perspective on whole vs. detail — and the discipline of stripping away until only the essential remains.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-3xl font-semibold m-0 mb-4">Currently</h2>
            <p className="text-text-secondary m-0 max-w-md">
              Product Designer at St1 — research, UX/UI, and accessibility for energy transition products. Based in{' '}
              {site.location}.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default About;
