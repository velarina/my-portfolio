import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Navbar() {
  const { navLinks, siteMeta } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'frosted-alabaster border-b border-border-delicate shadow-editorial'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-6 h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-headline font-semibold text-brand text-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue rounded-full px-1"
        >
          {siteMeta.brand}
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-meta font-medium text-muted-slate transition-colors duration-150 hover:text-deep-slate hover:bg-deep-slate/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteMeta.cvNavHref}
            download="Velarina-Nurmalakana-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-butter-yellow text-deep-slate px-5 py-2 text-meta font-medium transition-colors duration-150 hover:bg-deep-slate hover:text-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            Download CV ↓
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card border border-border-delicate text-deep-slate transition-colors duration-150 hover:bg-butter-soft"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-border-delicate bg-surface-card px-5 py-4"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-full text-body font-medium text-deep-slate hover:bg-butter-soft"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteMeta.cvNavHref}
              download="Velarina-Nurmalakana-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-butter-yellow text-deep-slate px-5 py-2.5 text-body font-medium"
            >
              Download CV ↓
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
