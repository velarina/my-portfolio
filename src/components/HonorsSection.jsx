import { useState } from 'react';
import { featuredCompetitions, moreCompetitions } from '../data/portfolioData';
import DeckCarousel from './DeckCarousel';
import { getCompetitionSlides } from './CompetitionSlides';

export default function HonorsSection({ onOpenDeck }) {
  const [showAllCompetitions, setShowAllCompetitions] = useState(false);

  const visibleMore = moreCompetitions.filter((comp) => showAllCompetitions || !comp.extra);

  return (
    <section id="honors" className="py-24 md:py-28 border-t border-border-delicate/70">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-eyebrow uppercase text-muted-slate">
            /06&nbsp;&nbsp;BEYOND THE TERMINAL
          </span>
          <h2 className="font-headline font-semibold text-h2-mobile md:text-h2-desktop text-deep-slate">
            Strategic thinking,{' '}
            <em className="font-serif-editorial italic font-normal text-sky-blue-deep">
              tested nationally
            </em>
            .
          </h2>
          <p className="text-body-md text-muted-slate text-pretty">
            Swipe through selected deck highlights showcasing commercial analysis and structured
            problem-solving.
          </p>
        </div>

        {/* 3 Featured Interactive Deck Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {featuredCompetitions.map((comp) => (
            <article
              key={comp.id}
              className="h-full bg-surface-card border border-border-delicate rounded-card p-3 shadow-editorial flex flex-col"
            >
              <DeckCarousel slides={getCompetitionSlides(comp.id)} captions={comp.captions} />

              <div className="px-3 pt-4 pb-3 flex flex-col gap-3 flex-1">
                <div>
                  <span
                    className={`inline-flex items-center rounded-full ${comp.badgeClass} px-3.5 py-1 text-body-xs font-medium`}
                  >
                    {comp.badge}
                  </span>
                </div>
                <h3 className="font-headline font-semibold text-h3-sm text-deep-slate">
                  {comp.title}
                </h3>
                <p className="text-body-xs text-muted-slate text-pretty">{comp.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* More Case Competitions & Challenges */}
        <div className="pt-4 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-headline font-semibold text-h3-sm text-deep-slate">
              More Case Competitions &amp; Challenges
            </h3>
          </div>

          <div className="border-t border-b border-border-delicate divide-y divide-border-delicate">
            {visibleMore.map((comp) => (
              <div
                key={comp.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 min-w-0 flex-1">
                  <span className="font-mono text-mono-meta text-muted-slate shrink-0">
                    {comp.year}
                  </span>
                  <span className="font-headline font-semibold text-body-sm text-deep-slate shrink-0">
                    {comp.title}
                  </span>
                  <span className="text-body-xs text-muted-slate truncate">{comp.subtitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDeck(comp)}
                  className="self-start md:self-auto shrink-0 inline-flex items-center gap-1 rounded-full border border-pill-border bg-surface-card text-deep-slate px-3.5 py-1 text-body-xs font-medium transition-colors duration-150 hover:bg-butter-soft hover:border-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
                >
                  Preview Slides ↗
                </button>
              </div>
            ))}
          </div>

          <div>
            <button
              type="button"
              aria-expanded={showAllCompetitions}
              onClick={() => setShowAllCompetitions((prev) => !prev)}
              className="text-body-xs font-medium text-sky-blue-deep hover:text-deep-slate transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue rounded-full px-1"
            >
              {showAllCompetitions ? 'Show fewer competitions ↑' : 'Show all competitions ↓'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
