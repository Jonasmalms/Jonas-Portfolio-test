import { Link } from 'react-router-dom';

/**
 * Compact secondary/archive row — keeps supporting work visible without competing
 * with primary case cards.
 */
function CompactCaseLink({ caseItem }) {
  return (
    <Link
      to={`/work/${caseItem.slug}`}
      className="group flex flex-col gap-2 border-b border-border py-5 no-underline text-inherit sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 hover:border-accent transition-colors"
    >
      <div className="min-w-0">
        <p className="m-0 text-xs uppercase tracking-[0.14em] text-text-secondary">
          {caseItem.client} · {caseItem.year}
        </p>
        <p className="mt-1 font-display text-xl font-semibold m-0 group-hover:text-accent transition-colors">
          {caseItem.shortTitle || caseItem.title}
        </p>
      </div>
      <p className="m-0 max-w-md text-sm text-text-secondary sm:text-right">{caseItem.summary}</p>
    </Link>
  );
}

export default CompactCaseLink;
