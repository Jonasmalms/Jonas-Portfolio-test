import { useEffect, useState } from 'react';

/**
 * In-page navigation for long case studies.
 * Horizontal on mobile; sticky under the header on larger screens.
 */
function CaseToc({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (!items.length) return undefined;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-[3.25rem] z-30 border-y border-border bg-surface/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-5">
        <ul className="flex gap-1 overflow-x-auto py-3 list-none m-0 p-0 scrollbar-thin">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  className={`inline-block rounded-md px-3 py-1.5 text-sm no-underline transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-stone-50'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-muted'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export default CaseToc;
