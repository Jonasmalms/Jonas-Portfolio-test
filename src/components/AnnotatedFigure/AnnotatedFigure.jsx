/**
 * Full-bleed figure with a craft annotation rail.
 * Callouts sit beside/below the image — not as floating badges on the media.
 */
function AnnotatedFigure({ image, index = 0, featured = false }) {
  const callouts = image.callouts?.length ? image.callouts : null;

  return (
    <figure className="m-0">
      <button
        type="button"
        onClick={image.onExpand}
        className="group relative block w-full overflow-hidden border-0 bg-slate-900 p-0 text-left cursor-zoom-in ring-1 ring-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
      >
        <img
          src={image.src}
          alt={image.alt}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          className={`block w-full h-auto transition duration-500 group-hover:opacity-95 ${
            featured || index === 0 ? 'min-h-[240px] object-cover object-top sm:min-h-[420px]' : ''
          }`}
        />
        <span className="pointer-events-none absolute bottom-3 right-3 bg-slate-950/75 px-2.5 py-1 text-xs text-stone-100 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
          Expand
        </span>
      </button>

      <figcaption className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
        <div className="border-l-2 border-accent pl-4">
          {image.step && (
            <p className="m-0 mb-2 font-mono text-xs text-accent">
              {String(image.step).padStart(2, '0')}
            </p>
          )}
          <p className="m-0 text-base sm:text-lg text-text-primary leading-relaxed font-medium">
            {image.caption || image.alt}
          </p>
          {image.note && (
            <p className="mt-2 mb-0 text-sm text-text-secondary leading-relaxed">{image.note}</p>
          )}
        </div>

        {callouts && (
          <ol className="m-0 list-none space-y-3 p-0">
            {callouts.map((callout, i) => (
              <li key={callout} className="flex gap-3 text-sm text-text-secondary leading-snug">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-slate-900 font-mono text-[11px] text-stone-50"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span>{callout}</span>
              </li>
            ))}
          </ol>
        )}
      </figcaption>
    </figure>
  );
}

export default AnnotatedFigure;
