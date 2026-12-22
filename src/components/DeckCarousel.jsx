import { useRef, useState } from 'react';

export default function DeckCarousel({ slides, captions }) {
  const [current, setCurrent] = useState(0);
  const startXRef = useRef(null);
  const draggingRef = useRef(false);
  const total = slides.length;

  const goTo = (index) => {
    setCurrent((index + total) % total);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    startXRef.current = e.clientX;
    draggingRef.current = true;
  };

  const handlePointerUp = (e) => {
    if (!draggingRef.current || startXRef.current === null) return;
    const diff = e.clientX - startXRef.current;
    if (Math.abs(diff) > 32) {
      goTo(diff < 0 ? current + 1 : current - 1);
    }
    startXRef.current = null;
    draggingRef.current = false;
  };

  const handlePointerCancel = () => {
    startXRef.current = null;
    draggingRef.current = false;
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="relative aspect-video w-full rounded-slide bg-slide-backdrop overflow-hidden select-none touch-pan-y border border-border-delicate/60"
      >
        <div
          className="flex h-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides}
        </div>

        {/* Top-right frosted counter pill */}
        <div className="absolute top-2.5 right-2.5 z-10 frosted-slide-pill border border-border-delicate/70 rounded-full px-2.5 py-0.5 font-mono text-mono-meta text-deep-slate pointer-events-none">
          {current + 1} / {total}
        </div>

        {/* Left & right circular frosted prev/next buttons */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goTo(current - 1);
          }}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full frosted-slide-pill border border-border-delicate/80 text-deep-slate inline-flex items-center justify-center transition-colors duration-150 hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
        >
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            chevron_left
          </span>
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goTo(current + 1);
          }}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full frosted-slide-pill border border-border-delicate/80 text-deep-slate inline-flex items-center justify-center transition-colors duration-150 hover:bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
        >
          <span className="material-symbols-outlined text-base" aria-hidden="true">
            chevron_right
          </span>
        </button>
      </div>

      {/* Centered pagination dots + subtle micro-caption */}
      <div className="flex flex-col items-center gap-1.5 pt-0.5">
        <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Slide pagination">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === current}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                index === current ? 'w-5 bg-sky-blue' : 'w-1.5 bg-pill-border'
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-muted-slate">{captions[current]}</span>
      </div>
    </div>
  );
}
