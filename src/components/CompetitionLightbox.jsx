import { useEffect, useState } from 'react';

export default function CompetitionLightbox({ deck, initialSlide = 0, onClose }) {
  const [slideIndex, setSlideIndex] = useState(initialSlide);

  useEffect(() => {
    setSlideIndex(initialSlide || 0);
  }, [deck, initialSlide]);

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
  const activeSlide = deck.slides[slideIndex] || deck.slides[0];
  const isPaper = deck.format === 'paper';
  const lang = deck.lang || 'EN';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#242A33]/60 backdrop-blur-sm"
    >
      <div
        className={`bg-white border border-[#EAE7E1] rounded-[20px] p-4 md:p-6 w-full shadow-editorial flex flex-col gap-4 max-h-[92vh] ${
          isPaper ? 'max-w-2xl' : 'max-w-4xl'
        }`}
      >
        <div className="flex items-start justify-between gap-4 shrink-0">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-mono text-[11px] font-medium text-[#3F6693]">
              {deck.eyebrow}
            </span>
            <h3
              id="lightbox-title"
              className="font-headline font-semibold text-base md:text-lg text-[#242A33]"
            >
              {deck.title}
            </h3>
            {deck.subtitle && (
              <p className="text-xs text-[#5F6976] truncate">{deck.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-8 h-8 rounded-full border border-[#EAE7E1] bg-[#FAF9F6] text-[#242A33] inline-flex items-center justify-center transition-colors duration-150 hover:bg-[#FBF3D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D89BA] shrink-0"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Viewport adapts cleanly for 16:9 decks vs portrait A4 papers */}
        <div
          className={`relative w-full rounded-[14px] bg-[#F2F4F7] border border-[#EAE7E1] overflow-hidden select-none flex items-center justify-center ${
            isPaper ? 'h-[62vh] md:h-[68vh]' : 'aspect-video max-h-[65vh]'
          }`}
        >
          {activeSlide?.image ? (
            <img
              src={activeSlide.image}
              alt={`${deck.title} — ${activeSlide.tag || `Page ${slideIndex + 1}`}`}
              className="w-full h-full object-contain bg-[#F2F4F7]"
            />
          ) : activeSlide?.node ? (
            <div className="w-full h-full flex items-center justify-center">
              {activeSlide.node}
            </div>
          ) : (
            <div
              className={`w-full h-full px-10 md:px-14 py-8 flex flex-col justify-between ${
                activeSlide?.accent || 'bg-white'
              }`}
            >
              <span className="font-mono text-xs font-medium text-[#3F6693]">
                {activeSlide?.tag}
              </span>
              <div className="flex flex-col gap-2 my-auto max-w-xl">
                <h4 className="font-headline font-semibold text-lg md:text-xl text-[#242A33]">
                  {activeSlide?.heading}
                </h4>
                <p className="text-sm md:text-base text-[#5F6976] leading-relaxed">
                  {activeSlide?.body}
                </p>
              </div>
              <span className="font-mono text-xs text-[#5F6976]">
                {activeSlide?.footer}
              </span>
            </div>
          )}

          {/* Counter pill */}
          <div className="absolute top-3 right-3 frosted-slide-pill border border-[#EAE7E1] rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums text-[#242A33] pointer-events-none">
            {slideIndex + 1} / {total} · {lang}
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(slideIndex - 1)}
                aria-label="Previous slide"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full frosted-slide-pill border border-[#EAE7E1] text-[#242A33] inline-flex items-center justify-center transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D89BA]"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => goTo(slideIndex + 1)}
                aria-label="Next slide"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full frosted-slide-pill border border-[#EAE7E1] text-[#242A33] inline-flex items-center justify-center transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D89BA]"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div
            className="flex items-center justify-center gap-1.5"
            role="tablist"
            aria-label="Lightbox slide pagination"
          >
            {deck.slides.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === slideIndex}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  index === slideIndex ? 'w-5 bg-[#5D89BA]' : 'w-1.5 bg-[#D5DCE4]'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-[#5F6976] tabular-nums">
            {isPaper ? 'Page' : 'Slide'} {slideIndex + 1} · {activeSlide?.tag || 'Preview'}
          </span>
        </div>
      </div>
    </div>
  );
}
