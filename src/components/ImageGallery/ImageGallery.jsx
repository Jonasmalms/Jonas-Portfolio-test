import { useEffect, useState } from 'react';

function ImageGallery({ images = [], layout = 'stack' }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i > 0 ? i - 1 : images.length - 1));
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex((i) => (i < images.length - 1 ? i + 1 : 0));
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, images.length]);

  if (!images.length) {
    return <p className="text-text-secondary">Visual artifacts will appear here when available.</p>;
  }

  return (
    <>
      <div className={layout === 'stack' ? 'space-y-14' : 'grid grid-cols-1 gap-10 sm:grid-cols-2'}>
        {images.map((image, index) => (
          <figure
            key={image.src}
            className={`m-0 ${index === 0 && layout === 'stack' ? '' : ''}`}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative block w-full overflow-hidden border-0 bg-slate-900 p-0 text-left cursor-zoom-in ring-1 ring-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className={`block w-full h-auto transition duration-500 group-hover:opacity-95 ${
                  index === 0 ? 'min-h-[240px] object-cover object-top sm:min-h-[420px]' : ''
                }`}
              />
              <span className="pointer-events-none absolute bottom-3 right-3 bg-slate-950/75 px-2.5 py-1 text-xs text-stone-100 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                Expand
              </span>
            </button>
            {(image.caption || image.alt) && (
              <figcaption className="mt-4 max-w-3xl border-l-2 border-accent pl-4">
                <p className="m-0 text-base text-text-primary leading-relaxed">
                  {image.caption || image.alt}
                </p>
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project image"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 border-0 bg-transparent text-3xl text-white cursor-pointer"
            aria-label="Close"
            onClick={() => setLightboxIndex(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 -translate-y-1/2 border-0 bg-transparent px-3 text-4xl text-white cursor-pointer"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i > 0 ? i - 1 : images.length - 1));
            }}
          >
            ‹
          </button>
          <img
            src={images[lightboxIndex].src}
            alt={images[lightboxIndex].alt}
            className="max-h-[90vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 border-0 bg-transparent px-3 text-4xl text-white cursor-pointer"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i < images.length - 1 ? i + 1 : 0));
            }}
          >
            ›
          </button>
          {images[lightboxIndex].caption && (
            <p className="absolute bottom-4 left-1/2 max-w-xl -translate-x-1/2 px-4 text-center text-sm text-stone-200">
              {images[lightboxIndex].caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}

export default ImageGallery;
