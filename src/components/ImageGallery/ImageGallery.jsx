import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import AnnotatedFigure from '../AnnotatedFigure/AnnotatedFigure';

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
      <div className={layout === 'stack' ? 'space-y-16 sm:space-y-20' : 'grid grid-cols-1 gap-10 sm:grid-cols-2'}>
        {images.map((image, index) => (
          <AnnotatedFigure
            key={image.src}
            image={{
              ...image,
              step: image.step ?? index + 1,
              onExpand: () => setLightboxIndex(index),
            }}
            index={index}
          />
        ))}
      </div>

      {lightboxIndex !== null &&
        createPortal(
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
              className="max-h-[85vh] max-w-full object-contain"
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
            {(images[lightboxIndex].caption || images[lightboxIndex].alt) && (
              <p className="absolute bottom-4 left-1/2 max-w-xl -translate-x-1/2 px-4 text-center text-sm text-stone-200">
                {images[lightboxIndex].caption || images[lightboxIndex].alt}
              </p>
            )}
          </div>,
          document.body
        )}
    </>
  );
}

export default ImageGallery;
