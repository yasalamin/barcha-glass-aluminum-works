import logoFull from '../assets/Logo/barcha-logo-full.png';
import {BRANCH_LOCATIONS, NAV_LINKS, SERVICES, SOCIAL_LINKS} from '../data/businessData';
import {FacebookColorIcon, InstagramColorIcon} from './SocialIcons';

export function Footer() {
  return (
    <footer className="bg-[#111317] text-slate-300 border-t border-white/10">
      <h2 className="sr-only">Footer Navigation and Locations</h2>
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-8">
          {/* Brand Summary */}
          <div className="col-span-2 lg:col-span-4">
            <a
              href="#home"
              className="inline-block bg-white rounded-sm px-2.5 py-1.5 sm:px-3 sm:py-2 mb-2.5 sm:mb-3 shadow-sm hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <img
                src={logoFull}
                alt="Barcha Glass & Aluminum Works official logo"
                className="h-10 sm:h-14 w-auto object-contain"
              />
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mb-3">
              Barcha Glass &amp; Aluminum Works has 25+ years of experience in glass fabrication,
              aluminum windows and doors, shopfronts, shower cabins, and installation across
              Gilgit-Baltistan.
            </p>

            <div className="flex items-center gap-2">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Barcha Glass & Aluminum Works on Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center p-1 bg-white/10 hover:bg-white/20 rounded-sm transition-transform hover:scale-105"
              >
                <InstagramColorIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Barcha Glass & Aluminum Works on Facebook"
                title="Facebook"
                className="inline-flex items-center justify-center p-1 bg-white/10 hover:bg-white/20 rounded-sm transition-transform hover:scale-105"
              >
                <FacebookColorIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-white mb-2">
              Quick Links
            </h3>
            <ul className="space-y-1 sm:space-y-1.5 text-xs sm:text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-white mb-2">
              Services
            </h3>
            <ul className="space-y-1 sm:space-y-1.5 text-xs sm:text-sm">
              {SERVICES.map((service) => (
                <li key={service.number}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch Locations & Phone Numbers */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-white mb-2">
              Locations
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 text-xs sm:text-sm">
              {BRANCH_LOCATIONS.map((branch) => (
                <div key={branch.id}>
                  <p className="font-semibold text-white">{branch.areaTitle}</p>
                  <p className="text-slate-400 text-[11px] sm:text-xs mt-0.5">{branch.address}</p>
                  <a
                    href={`tel:+${branch.whatsappNumber}`}
                    className="text-[11px] sm:text-xs text-[#7DD3FC] hover:underline mt-0.5 inline-block tabular-nums"
                  >
                    {branch.displayPhone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle Divider & Copyright */}
        <div className="mt-5 sm:mt-8 pt-3.5 sm:pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 text-[11px] sm:text-xs text-slate-400">
          <p>© 2026 Barcha Glass &amp; Aluminum Works. All Rights Reserved.</p>
          <p>Gilgit-Baltistan, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
