import {useEffect, useState} from 'react';
import {Menu, X, MessageCircle} from 'lucide-react';
import logoMark from '../assets/Logo/barcha-logo-mark.png';
import {NAV_LINKS, PRIMARY_WHATSAPP_NUMBER, buildWhatsAppUrl} from '../data/businessData';

export function BrandLogo({className = 'w-5 h-5 sm:w-7 sm:h-7'}: {className?: string}) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-white rounded-sm p-0.5 shadow-sm ring-1 ring-white/20 shrink-0 overflow-hidden ${className}`}
    >
      <img
        src={logoMark}
        alt="Barcha Glass & Aluminum Works logo"
        className="w-full h-full object-contain"
      />
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const directQuoteUrl = buildWhatsAppUrl(PRIMARY_WHATSAPP_NUMBER);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b ${
        scrolled || mobileOpen
          ? 'bg-[#111317]/95 backdrop-blur-md border-white/15 shadow-md'
          : 'bg-[#111317]/80 backdrop-blur-md border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-11 sm:h-14 flex items-center justify-between gap-2 sm:gap-3">
        {/* Zone 1: Logo + Single-line Brand Wordmark */}
        <a
          href="#home"
          className="min-w-0 inline-flex items-center gap-1.5 sm:gap-2 text-[11px] min-[400px]:text-xs sm:text-[13px] lg:text-sm font-bold tracking-[0.02em] text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <BrandLogo />
          <span className="truncate">BARCHA GLASS &amp; ALUMINUM WORKS</span>
        </a>

        {/* Zone 2: Clean Single-Line Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#38BDF8] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Compact Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={directQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#1E40AF] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Get a Quote</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 text-white border border-white/15 rounded-sm hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#111317] border-t border-white/10">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-3.5 py-2 flex flex-col divide-y divide-white/10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-xs font-medium text-slate-200 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 pb-1">
              <a
                href={directQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#1E40AF] to-[#0284C7] rounded-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
