import { Zap } from 'lucide-react';
import { NAV_LINKS } from '../data/landingData';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-gutter-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary-container text-primary border border-primary/30 shrink-0">
            <Zap className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-title text-[18px] leading-[24px] font-bold text-on-surface tracking-tight">
            Acelerador B2B
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-[14px] leading-[18px] font-semibold text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <a
            href="#fechamento"
            className="inline-flex items-center justify-center bg-primary hover:bg-secondary text-on-primary font-label text-[14px] leading-[18px] font-bold px-gutter-md py-gutter-sm rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Começar agora
          </a>
        </div>
      </div>
    </header>
  );
}
