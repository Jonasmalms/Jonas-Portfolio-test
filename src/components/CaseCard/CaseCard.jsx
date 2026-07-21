import { Link } from 'react-router-dom';
import TagList from '../TagList/TagList';
import Reveal from '../Reveal/Reveal';

function CaseCard({ caseItem, featured = false, index = 0 }) {
  return (
    <Reveal delay={index * 80} className={featured ? 'sm:col-span-2' : ''}>
      <Link
        to={`/work/${caseItem.slug}`}
        className="group block no-underline text-inherit focus-visible:outline-offset-4"
      >
        <div
          className={`relative overflow-hidden bg-slate-900 ${
            featured ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={caseItem.coverImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-95 transition duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
            <p className="m-0 text-xs font-medium uppercase tracking-[0.14em] text-teal-400">
              {caseItem.client}
              {caseItem.kind === 'experience' ? ' · Experience' : ''}
            </p>
            <p className="m-0 text-xs text-stone-200/90">{caseItem.year}</p>
          </div>
        </div>
        <div className="pt-5">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary m-0 group-hover:text-accent transition-colors">
            {caseItem.shortTitle || caseItem.title}
          </h3>
          <p className="mt-2 mb-3 max-w-2xl text-base text-text-secondary">{caseItem.summary}</p>
          {caseItem.brief?.changed && (
            <p className="mb-4 max-w-2xl text-sm text-text-primary m-0 border-l-2 border-accent pl-3">
              <span className="text-xs uppercase tracking-[0.12em] text-accent block mb-1">Outcome</span>
              {caseItem.brief.changed}
            </p>
          )}
          <TagList tags={caseItem.tags} />
        </div>
      </Link>
    </Reveal>
  );
}

export default CaseCard;
