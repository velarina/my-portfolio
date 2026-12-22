import { useEffect, useState } from 'react';

export default function CompetitionLightbox({ deck, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [deck]);

  useEffect(() => {
    if (!deck) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => (prev + 1) % deck.slides.length);
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => (prev - 1 + deck.slides.length) % deck.slides.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [deck, onClose]);

  if (!deck) return null;

  const total = deck.slides.length;
  const activeSlide = deck.slides[slideIndex];

  const goTo = (index) => {
    setSlideIndex((index + total) % total);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-deep-slate/45 backdrop-blur-sm"
    >
      <div className="bg-surface-card border border-border-delicate rounded-card p-5 md:p-6 max-w-2xl w-full shadow-editorial flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-tag uppercase text-sky-blue-deep">
              {deck.eyebrow}
            </span>
            <h3 id="lightbox-title" className="font-headline font-semibold text-h3-sm text-deep-slate">
              {deck.title}
            </h3>
            <p className="text-body-xs text-muted-slate">{deck.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide preview"
            className="w-8 h-8 rounded-full border border-border-delicate bg-alabaster text-deep-slate inline-flex items-center justify-center transition-colors duration-150 hover:bg-butter-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue shrink-0"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative aspect-video w-full rounded-slide bg-slide-backdrop border border-border-delicate overflow-hidden select-none">
          <div className={`w-full h-full px-12 py-6 flex flex-col justify-between ${activeSlide.accent}`}>
            <span className="font-mono text-mono-tag uppercase text-sky-blue-deep">
              {activeSlide.tag}
            </span>
            <div className="flex flex-col gap-2 my-auto">
              <h4 className="font-headline font-semibold text-h3-approach text-deep-slate">
                {activeSlide.heading}
              </h4>
              <p className="text-body-sm text-muted-slate text-pretty">{activeSlide.body}</p>
            </div>
            <span className="font-mono text-mono-meta text-muted-slate">{activeSlide.footer}</span>
          </div>

          <div className="absolute top-3 right-3 frosted-slide-pill border border-border-delicate/70 rounded-full px-2.5 py-0.5 font-mono text-mono-meta text-deep-slate pointer-events-none">
            {slideIndex + 1} / {total}
          </div>

          <button
            type="button"
            onClick={() => goTo(slideIndex - 1)}
            aria-label="Previous slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full frosted-slide-pill border border-border-delicate text-deep-slate inline-flex items-center justify-center transition-colors duration-150 hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            onClick={() => goTo(slideIndex + 1)}
            aria-label="Next slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full frosted-slide-pill border border-border-delicate text-deep-slate inline-flex items-center justify-center transition-colors duration-150 hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Lightbox slide pagination">
            {deck.slides.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === slideIndex}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  index === slideIndex ? 'w-5 bg-sky-blue' : 'w-1.5 bg-pill-border'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-slate">
            Slide {slideIndex + 1} • {activeSlide.tag}
          </span>
        </div>
      </div>
    </div>
  );
}
