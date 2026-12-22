import { siteMeta } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-24 md:pt-10 md:pb-28">
      {/* Soft Watercolor Ambient Blooms around outer edges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-28 -left-28 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: '#A9CBE8' }}
        />
        <div
          className="absolute top-12 -right-28 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: '#B7DDD0' }}
        />
        <div
          className="absolute -bottom-24 left-1/4 w-80 h-72 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: '#F7E4A6' }}
        />
        <div
          className="absolute bottom-8 right-1/4 w-72 h-64 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: '#F5DCD4' }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-6 flex flex-col">
        {/* Whisper-small top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-14 md:pb-20 border-b border-border-delicate/70 font-mono text-mono-meta text-muted-slate">
          <span>{siteMeta.role}</span>
          <span className="hidden sm:inline">{siteMeta.fullName.toLowerCase()}</span>
          <span>{siteMeta.yearLabel}</span>
        </div>

        {/* Centered Editorial Display Statement */}
        <div className="py-14 md:py-20 flex flex-col items-center text-center gap-7">
          <h1 className="text-hero-mobile sm:text-hero-tablet lg:text-hero-desktop text-balance">
            <span className="block font-headline font-semibold text-deep-slate">
              Head in the cloud.
            </span>
            <span className="block font-serif-editorial italic font-normal text-sky-blue-deep mt-1">
              Grounded in logic.
            </span>
          </h1>

          <p className="max-w-xl text-body-md md:text-body-lg text-muted-slate text-pretty">
            I bridge enterprise business requirements, system blueprints, and reproducible AWS
            infrastructure—turning complex operational goals into scalable, validated cloud
            architectures.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-deep-slate text-warm-ivory px-7 py-3 text-body-sm font-medium transition-colors duration-150 hover:bg-sky-blue-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
            >
              Explore My Work →
            </a>
            <a
              href={siteMeta.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-surface-card/85 border border-pill-border text-deep-slate px-7 py-3 text-body-sm font-medium transition-colors duration-150 hover:bg-butter-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Delicate bottom scroll indicator */}
        <div className="pt-8 flex flex-col items-center gap-3">
          <div className="w-px h-8 bg-pill-border" aria-hidden="true" />
          <span className="font-mono text-mono-tag text-muted-slate">scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
