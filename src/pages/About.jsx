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
        description="Jonas Malm is a Stockholm-based Product Designer (UX/UI) focused on clear, usable, accessible experiences — currently at St1."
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
                I’m a Product Designer (UX/UI) in Stockholm. I work across the product design process — UX research,
                user flows, wireframes, high-fidelity prototypes, UI design, accessibility, and usability improvements —
                with developers and stakeholders.
              </p>
              <p className="m-0">
                I’m drawn to problems that demand clarity: data-heavy views, decision-dense flows, and experiences where
                every word and step matters. Recent focus includes{' '}
                <strong className="text-text-primary font-semibold">energy and sustainability</strong>.
              </p>
              <p className="m-0">
                Six years as a Music Designer at Royal Streaming shaped the method: start with the goal and feeling,
                establish constraints, iterate quickly, and validate in the real world.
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
            <h2 className="font-display text-3xl font-semibold m-0 mb-10">How I work</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {site.approach.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <p className="font-mono text-xs text-accent m-0 mb-2">0{index + 1}</p>
                <h3 className="font-display text-xl font-semibold m-0 mb-2">{item.title}</h3>
                <p className="text-text-secondary m-0">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold m-0 mb-4">Currently</h2>
            <p className="text-text-secondary m-0 max-w-md">
              <strong className="text-text-primary font-semibold">{site.currentRole.title}</strong> at{' '}
              {site.currentRole.company}. {site.currentRole.summary}
            </p>
            <div className="mt-6">
              <Button label="Role details" to="/work/st1-energy-transition" variant="secondary" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-3xl font-semibold m-0 mb-4">Beyond the screen</h2>
            <p className="text-text-secondary m-0 max-w-md">
              When I’m not designing, I shoot analog photos and play in two indie bands. Music and photography keep
              perspective on whole vs. detail — and the discipline of stripping away until only the essential remains.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold m-0 mb-6">I believe in</h2>
            <ul className="list-none m-0 p-0 grid gap-4 sm:grid-cols-2">
              {resume.beliefs.map((belief) => (
                <li key={belief} className="text-text-secondary">
                  {belief}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default About;
