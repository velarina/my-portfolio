import { siteMeta } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-footer-tint text-deep-slate rounded-t-panel pt-16 pb-10 relative overflow-hidden"
    >
      {/* Dreamy pastel watercolor gradient blooms along the edges echoing the Hero section */}
      <div
        className="pointer-events-none absolute -top-24 -left-16 w-96 h-72 rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #A9CBE8 0%, #B7DDD0 55%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 -right-16 w-96 h-72 rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #F7E4A6 0%, #F5DCD4 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-64 rounded-full opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #B7DDD0 0%, #A9CBE8 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-4 max-w-2xl">
          <h2 className="font-headline font-semibold text-cta-mobile md:text-cta-desktop text-deep-slate">
            Let&apos;s build something{' '}
            <em className="font-serif-editorial italic font-normal text-sky-blue-deep">
              thoughtful
            </em>{' '}
            together.
          </h2>
          <p className="text-body-md md:text-body-lg text-muted-slate text-pretty">
            Open to Cloud Solution Architect, Cloud Engineer, and Technical Pre-Sales opportunities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteMeta.email}`}
            className="inline-flex items-center justify-center rounded-full bg-deep-slate text-white px-6 py-3 text-body-xs font-medium transition-colors duration-150 hover:bg-sky-blue-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            {siteMeta.email}
          </a>
          <a
            href={siteMeta.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full frosted-slide-pill border border-pill-border text-deep-slate px-6 py-3 text-body-xs font-medium transition-colors duration-150 hover:bg-surface-card hover:border-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            LinkedIn ↗
          </a>
          <a
            href={siteMeta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full frosted-slide-pill border border-pill-border text-deep-slate px-6 py-3 text-body-xs font-medium transition-colors duration-150 hover:bg-surface-card hover:border-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            GitHub ↗
          </a>
          <a
            href={siteMeta.cvFooterHref}
            className="inline-flex items-center justify-center rounded-full frosted-slide-pill border border-pill-border text-deep-slate px-6 py-3 text-body-xs font-medium transition-colors duration-150 hover:bg-surface-card hover:border-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            Download CV ↓
          </a>
        </div>

        <div className="pt-8 mt-4 border-t border-footer-divider flex flex-col sm:flex-row items-center justify-between gap-4 text-body-xs text-deep-slate">
          <span>{siteMeta.copyright}</span>
          <span>{siteMeta.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
