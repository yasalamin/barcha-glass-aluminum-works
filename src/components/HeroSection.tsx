import {useState} from 'react';
import {ArrowDownRight, MessageCircle} from 'lucide-react';
import {HERO_IMAGE, PRIMARY_WHATSAPP_NUMBER, buildWhatsAppUrl} from '../data/businessData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const directWhatsAppUrl = buildWhatsAppUrl(PRIMARY_WHATSAPP_NUMBER);

  return (
    <section
      id="home"
      className="relative min-h-[46vh] sm:min-h-[64vh] lg:min-h-[70vh] flex items-end bg-[#111317] text-white overflow-hidden"
    >
      {/* Architectural Storefront Backdrop */}
      {!imageError ? (
        <img
          src={HERO_IMAGE}
          alt="Modern commercial tempered glass storefront and dark anodized aluminum facade by Barcha Glass and Aluminum Works"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#111317] via-[#1B2230] to-[#0F172A] architectural-grid-dark"
        />
      )}

      {/* Measured Dark Charcoal & Steel Blue Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111317] via-[#111317]/75 to-[#111317]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111317]/90 via-[#111317]/55 to-transparent"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 pt-16 pb-6 sm:pt-24 sm:pb-12">
        <div className="max-w-3xl">
          <h1
            className="hero-reveal-1 font-bold tracking-tight text-white leading-[1.08] mb-2 sm:mb-4"
            style={{
              fontSize: 'clamp(1.5rem, 4.4vw, 3.75rem)',
              textWrap: 'balance',
            }}
          >
            Leaders in Glass
            <span className="sr-only">
              {' '}
              — Barcha Glass &amp; Aluminum Works in Gilgit-Baltistan
            </span>
          </h1>

          <p className="hero-reveal-2 text-xs sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl mb-4 sm:mb-6">
            With 25+ years of experience, we build reliable glass and aluminum solutions for
            homes, shops, offices, and commercial spaces across Gilgit-Baltistan.
          </p>

          <div className="hero-reveal-3 flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#1E40AF] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] rounded-sm transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7DD3FC]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Compact Architectural Bottom Strip */}
        <div className="mt-4 sm:mt-8 pt-3 sm:pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-2 sm:gap-6 text-[11px] sm:text-sm text-slate-300">
          <div>
            <span className="block text-white font-semibold mb-0.5">Danyore Branch</span>
            <span>Main Chowk Danyore, Gilgit</span>
          </div>
          <div>
            <span className="block text-white font-semibold mb-0.5">N-35 Gilgit Branch</span>
            <span>N-35, Gilgit, Pakistan</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="block text-white font-semibold mb-0.5">Core Focus</span>
            <span>Custom Glass &amp; Aluminum Work</span>
          </div>
        </div>
      </div>
    </section>
  );
}
