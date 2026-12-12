import {MessageCircle, Phone} from 'lucide-react';
import {BRANCH_LOCATIONS, SOCIAL_LINKS, buildWhatsAppUrl} from '../data/businessData';
import {RevealSection} from './RevealSection';
import {FacebookColorIcon, InstagramColorIcon} from './SocialIcons';

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-12 sm:scroll-mt-14 bg-white py-6 sm:py-11 lg:py-14">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
            {/* Left Heading & Colored Social Logo Links */}
            <div className="lg:col-span-5">
              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#1E40AF] mb-1">
                Contact &amp; WhatsApp
              </p>
              <h2
                className="text-xl sm:text-3xl font-bold tracking-tight text-[#111317] leading-[1.15] mb-2 sm:mb-3.5"
                style={{textWrap: 'balance'}}
              >
                Let&apos;s Build Something Together.
              </h2>
              <p className="text-xs sm:text-[15px] text-[#4B5563] leading-relaxed mb-3.5 sm:mb-5">
                Speak with our team on WhatsApp or phone for a quick discussion about your
                measurements, materials, glass, aluminum, or installation needs.
              </p>

              <div className="pt-3 border-t border-[#E2E6EC] flex items-center justify-between sm:block">
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563] sm:mb-2.5">
                  Follow Our Work
                </p>
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Instagram"
                    title="Instagram"
                    className="inline-flex items-center justify-center p-1 sm:p-1.5 border border-[#DCE1E8] hover:border-[#94A3B8] bg-white rounded-sm transition-transform hover:scale-105"
                  >
                    <InstagramColorIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </a>

                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Facebook"
                    title="Facebook"
                    className="inline-flex items-center justify-center p-1 sm:p-1.5 border border-[#DCE1E8] hover:border-[#94A3B8] bg-white rounded-sm transition-transform hover:scale-105"
                  >
                    <FacebookColorIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Dual Branch WhatsApp & Phone Cards */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-5">
              {BRANCH_LOCATIONS.map((branch) => (
                <div
                  key={branch.id}
                  className="border border-[#DCE1E8] bg-[#F8FAFC] p-3 sm:p-5 rounded-sm flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.06em] text-[#1E40AF] mb-0.5 sm:mb-1">
                      {branch.label}
                    </p>
                    <h3 className="text-xs sm:text-lg font-bold text-[#111317] tracking-tight mb-0.5">
                      {branch.areaTitle}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-[#4B5563] mb-2.5 sm:mb-3">
                      {branch.address}
                    </p>

                    <div className="flex items-center gap-1.5 text-xs sm:text-base font-bold text-[#111317] tabular-nums mb-3 sm:mb-4">
                      <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1E40AF] shrink-0" aria-hidden="true" />
                      <a href={`tel:+${branch.whatsappNumber}`} className="hover:text-[#1E40AF] transition-colors truncate">
                        {branch.displayPhone}
                      </a>
                    </div>

                  </div>

                  <a
                    href={buildWhatsAppUrl(branch.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-sm font-semibold text-white bg-gradient-to-r from-[#1E40AF] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] rounded-sm transition-all duration-200"
                  >
                    <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
