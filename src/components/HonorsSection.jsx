import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import DeckCarousel from './DeckCarousel';
import { getCompetitionSlides } from './CompetitionSlides';

export default function HonorsSection({ onOpenDeck }) {
  const { featuredCompetitions, moreCompetitions } = usePortfolio();
  const [showAllCompetitions, setShowAllCompetitions] = useState(false);

  const visibleMore = showAllCompetitions ? moreCompetitions : moreCompetitions.slice(0, 4);

  const handleExpandFeatured = (comp, slideIndex) => {
    const renderedSlides = getCompetitionSlides(comp.id).map((fallbackSlide, index) => {
      const customUrl = comp.slideImages?.[index];
      if (customUrl) {
        return {
          image: customUrl,
          tag: comp.captions?.[index] || `Slide ${index + 1}`,
        };
      }
      return {
        node: fallbackSlide,
        tag: comp.captions?.[index] || `Slide ${index + 1}`,
      };
    });

    onOpenDeck({
      eyebrow: `${comp.metaTag || comp.lang || 'EN'} · ${comp.caseType || comp.badge}`,
      title: comp.title,
      subtitle: comp.description,
      format: 'deck',
      lang: comp.lang || 'EN',
      slides: renderedSlides,
      initialSlide: slideIndex,
    });
  };

  return (
    <section id="honors" className="py-24 md:py-28 border-t border-[#EAE7E1]/80 bg-[#FAF9F6]">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col">
        {/* HEADER */}
        <div className="flex flex-col gap-3 max-w-2xl mb-12 md:mb-14">
          <span className="font-mono text-xs tracking-[0.08em] text-[#5F6976]">
            /06 &nbsp;STRATEGIC ACUMEN
          </span>
          <h2 className="font-headline font-semibold text-heading text-deep-slate text-balance">
            Strategic thinking, tested nationally &amp; globally.
          </h2>
          <p className="text-base text-[#5F6976] text-pretty">
            Selected business case decks bridging commercial viability, enterprise integration, and
            structured problem-solving.
          </p>
        </div>

        {/* PART A — 3 FEATURED 16:9 INTERACTIVE DECK CARDS (3-column equal grid, 24px gap) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {featuredCompetitions.map((comp) => {
            const slides = getCompetitionSlides(comp.id).map((fallbackSlide, index) => {
              const customUrl = comp.slideImages?.[index];
              if (customUrl) {
                return (
                  <img
                    key={`${comp.id}-img-${index}`}
                    src={customUrl}
                    alt={comp.captions?.[index] || `${comp.title} slide ${index + 1}`}
                    className="w-full h-full shrink-0 object-cover bg-[#F2F4F7]"
                  />
                );
              }
              return fallbackSlide;
            });

            return (
              <article
                key={comp.id}
                className="h-full bg-white border border-[#EAE7E1] rounded-[20px] p-3 shadow-editorial flex flex-col gap-3.5"
              >
                <DeckCarousel
                  slides={slides}
                  captions={comp.captions}
                  lang={comp.lang || 'EN'}
                  onExpand={(idx) => handleExpandFeatured(comp, idx)}
                />

                {/* Metadata Row */}
                <div className="px-2 flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium text-[#242A33] ${
                      comp.pillClass || 'bg-[#DCEAF7]'
                    }`}
                  >
                    {comp.caseType || comp.badge}
                  </span>
                  <span className="font-mono text-[11px] text-[#5F6976] whitespace-nowrap">
                    {comp.metaTag || ''}
                  </span>
                </div>

                {/* Card Text */}
                <div className="px-2 pb-2 flex flex-col gap-2 flex-1">
                  <h3 className="font-headline font-semibold text-[17px] leading-[1.35] text-[#242A33]">
                    {comp.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#5F6976] text-pretty">
                    {comp.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* PART B — COMPACT ARCHIVE LIST (48px top gap) */}
        <div className="mt-12 flex flex-col gap-5">
          <h3 className="font-mono text-xs tracking-[0.06em] uppercase text-[#5F6976]">
            More case competitions &amp; papers
          </h3>

          <div className="border-t border-b border-[#EAE7E1] divide-y divide-[#EAE7E1]">
            {visibleMore.map((comp) => (
              <div
                key={comp.id}
                className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0 flex-1">
                  <span className="font-mono text-xs text-[#5F6976] tabular-nums shrink-0 w-12">
                    {comp.year}
                  </span>
                  <span className="font-headline font-semibold text-sm text-[#242A33] shrink-0">
                    {comp.title}
                  </span>
                  <span
                    className={`self-start sm:self-auto inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium text-[#242A33] shrink-0 ${
                      comp.pillClass || 'bg-[#DCEAF7]'
                    }`}
                  >
                    {comp.caseType}
                  </span>
                  <span className="text-xs text-[#5F6976] truncate">
                    {comp.outcome || comp.subtitle}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDeck(comp)}
                  className="self-start lg:self-auto shrink-0 inline-flex items-center gap-1 rounded-full border border-[#D5DCE4] bg-white text-[#242A33] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 hover:bg-[#FBF3D9] hover:border-[#242A33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D89BA]"
                >
                  {comp.triggerLabel || (comp.format === 'paper' ? 'Preview Paper ↗' : 'Preview Deck ↗')}
                </button>
              </div>
            ))}
          </div>

          {moreCompetitions.length > 4 && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                aria-expanded={showAllCompetitions}
                onClick={() => setShowAllCompetitions((prev) => !prev)}
                className="text-xs font-medium text-[#3F6693] hover:text-[#242A33] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5D89BA] rounded-full px-3 py-1.5"
              >
                {showAllCompetitions
                  ? 'Show fewer archived cases ↑'
                  : `Show all ${moreCompetitions.length} archived cases ↓`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
