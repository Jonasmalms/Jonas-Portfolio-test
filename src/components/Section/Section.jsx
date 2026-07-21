import Reveal from '../Reveal/Reveal';

function Section({
  id,
  eyebrow,
  title,
  children,
  className = '',
  wide = false,
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-20 ${className}`}>
      <div className={`mx-auto px-5 ${wide ? 'max-w-6xl' : 'max-w-3xl'}`}>
        {(eyebrow || title) && (
          <Reveal className="mb-8">
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary m-0 text-balance">
                {title}
              </h2>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function Prose({ children }) {
  return <div className="prose-case space-y-4 text-text-secondary text-[1.05rem] leading-relaxed">{children}</div>;
}

export function BulletList({ items = [] }) {
  return (
    <ul className="m-0 space-y-3 list-none p-0">
      {items.map((item) => (
        <li key={item} className="relative pl-5 text-text-secondary">
          <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default Section;
