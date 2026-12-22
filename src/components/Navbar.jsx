import { useState } from 'react';
import { navLinks, siteMeta } from '../data/portfolioData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full frosted-alabaster">
      <div className="max-w-6xl mx-auto px-5 md:px-6 h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-headline font-semibold text-2xl tracking-tight text-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue rounded-full px-1"
        >
          {siteMeta.brand}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 bg-surface-card border border-border-delicate rounded-full px-2 py-1.5 shadow-editorial"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-body-xs font-medium text-muted-slate transition-colors duration-150 hover:bg-butter-soft hover:text-deep-slate"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteMeta.cvNavHref}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-butter-yellow text-deep-slate px-5 py-2 text-body-xs font-medium transition-colors duration-150 hover:bg-deep-slate hover:text-warm-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            <span>Download CV ↓</span>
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
                className="px-4 py-2 rounded-full text-body-xs font-medium text-deep-slate hover:bg-butter-soft"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteMeta.cvNavHref}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-butter-yellow text-deep-slate px-5 py-2.5 text-body-xs font-medium"
            >
              Download CV ↓
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
