import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { siteMeta } = usePortfolio();
  return (
    <footer
      id="contact"
      className="bg-footer-tint text-deep-slate rounded-t-panel pt-16 pb-10 relative overflow-hidden"
    >
      {/* Dreamy pastel watercolor gradient blooms echoing the hero */}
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
          <h2 className="font-headline font-semibold text-heading text-deep-slate">
            Let&apos;s build something thoughtful together.
          </h2>
          <p className="text-body text-muted-slate text-pretty max-w-[65ch]">
            Open to Cloud Solution Architect, Cloud Engineer, and Technical Pre-Sales opportunities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${siteMeta.email}`}
            className="inline-flex items-center justify-center rounded-full bg-deep-slate text-white px-6 py-3 text-meta font-medium transition-colors duration-150 hover:bg-sky-blue-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            {siteMeta.email}
          </a>
          <a
            href={siteMeta.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-meta font-medium text-deep-slate underline-offset-4 hover:underline hover:text-sky-blue-deep transition-colors duration-150 px-2 py-2"
          >
            LinkedIn ↗
          </a>
          <a
            href={siteMeta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-meta font-medium text-deep-slate underline-offset-4 hover:underline hover:text-sky-blue-deep transition-colors duration-150 px-2 py-2"
          >
            GitHub ↗
          </a>
          <a
            href={siteMeta.cvFooterHref}
            download="Velarina-Nurmalakana-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-meta font-medium text-deep-slate underline-offset-4 hover:underline hover:text-sky-blue-deep transition-colors duration-150 px-2 py-2"
          >
            Download CV ↓
          </a>
        </div>

        <div className="pt-8 mt-4 border-t border-footer-divider flex flex-col sm:flex-row items-center justify-between gap-4 text-meta text-muted-slate">
          <span>{siteMeta.copyright}</span>
          <span>{siteMeta.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
