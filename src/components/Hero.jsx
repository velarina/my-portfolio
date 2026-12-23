import { usePortfolio } from '../context/PortfolioContext';

export default function Hero() {
  const { siteMeta } = usePortfolio();
  return (
    <section className="relative -mt-20 overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      {/* Soft watercolor ambient blooms bleeding seamlessly to y = 0 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-28 -left-28 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: '#A9CBE8' }}
        />
        <div
          className="absolute top-12 -right-28 w-96 h-96 rounded-full opacity-30 blur-3xl"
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

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-6 flex flex-col items-center text-center gap-7">
        <h1 className="font-headline font-semibold text-hero-display text-deep-slate text-balance">
          Head in the cloud. Grounded in logic.
        </h1>

        <p className="max-w-xl text-body text-muted-slate text-pretty">
          Bridging enterprise business requirements, system blueprints, and reproducible AWS
          infrastructure into scalable, validated cloud architectures.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-full bg-deep-slate text-warm-ivory px-7 py-3 text-body font-medium transition-colors duration-150 hover:bg-sky-blue-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            Explore my work →
          </a>
          <a
            href={siteMeta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-body font-medium text-sky-blue-deep underline-offset-4 hover:underline hover:text-deep-slate transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue rounded-sm"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
