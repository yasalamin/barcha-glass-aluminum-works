import {ExternalLink, MessageCircle} from 'lucide-react';
import {BRANCH_LOCATIONS, buildWhatsAppUrl} from '../data/businessData';
import {RevealSection} from './RevealSection';

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="scroll-mt-12 sm:scroll-mt-14 bg-[#F4F6F8] py-6 sm:py-11 lg:py-14 border-b border-[#E2E6EC] services-dot-pattern"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="mb-3.5 sm:mb-6">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#C4B5FD] mb-1">
              Our Locations
            </p>
            <h2
              className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-[1.15]"
              style={{textWrap: 'balance'}}
            >
              Find Us in Gilgit-Baltistan.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
            {BRANCH_LOCATIONS.map((branch) => (
              <article
                key={branch.id}
                className="bg-white border border-[#DCE1E8] rounded-sm overflow-hidden flex flex-col"
              >
                {/* Compact Integrated Google Map */}
                <div className="h-32 sm:h-44 w-full bg-[#E5E7EB] border-b border-[#DCE1E8]">
                  <iframe
                    title={`${branch.businessName} — ${branch.areaTitle} Map`}
                    src={branch.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>

                {/* Compact Branch Info */}
                <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-3">
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-semibold text-[#1E40AF] uppercase tracking-[0.06em] mb-0.5">
                      {branch.areaTitle}
                    </p>
                    <h3 className="text-sm sm:text-base font-bold text-[#111317] tracking-tight mb-1.5 sm:mb-2">{branch.areaTitle}</h3>
                    <p className="text-xs sm:text-sm text-[#4B5563]">Working hours: 9:00 AM–6:00 PM, Monday–Thursday and Saturday–Sunday. Friday closed.</p>
                  </div>

                  {/* Compact Actions */}
                  <div className="pt-2.5 border-t border-[#E5E7EB] flex items-center gap-2">
                    <a
                      href={branch.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 text-[11px] sm:text-xs font-semibold text-[#111317] border border-[#CBD5E1] hover:border-[#111317] rounded-sm transition-colors whitespace-nowrap"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={buildWhatsAppUrl(branch.whatsappNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 text-[11px] sm:text-xs font-semibold text-white bg-gradient-to-r from-[#1E40AF] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] rounded-sm transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
