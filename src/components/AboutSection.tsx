import {useState} from 'react';
import {ABOUT_APPROACH_STEPS, ABOUT_IMAGE} from '../data/businessData';
import {RevealSection} from './RevealSection';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-12 sm:scroll-mt-14 bg-white py-6 sm:py-11 lg:py-14 border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-stretch">
            {/* Plain, Easy-to-Read Copy & 5-Part Approach */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#1E40AF] mb-1">
                  About Us
                </p>
                <h2
                  className="text-xl sm:text-3xl font-bold tracking-tight text-[#111317] leading-[1.15] mb-2 sm:mb-3.5"
                  style={{textWrap: 'balance'}}
                >
                  25+ Years of Glass &amp; Aluminum Experience
                </h2>

                <p className="text-xs sm:text-[15px] text-[#4B5563] leading-relaxed mb-2">
                  Barcha Glass &amp; Aluminum Works has more than 25 years of experience in glass
                  fabrication and aluminum installation. We serve Gilgit, Danyore, and towns
                  across Gilgit-Baltistan with reliable work for homes, shops, offices, and
                  commercial buildings.
                </p>
                <p className="text-xs sm:text-[15px] text-[#4B5563] leading-relaxed mb-3.5 sm:mb-5">
                  Our services include glass shopfronts, aluminum windows and doors, partitions,
                  shower cabins, custom glass cutting, and complete installation.
                </p>
              </div>

              <div className="border-t border-[#E2E6EC] pt-3 sm:pt-4">
                <h3 className="text-xs sm:text-sm font-semibold text-[#111317] mb-1.5 sm:mb-2">
                  How We Handle Every Job
                </h3>
                <ol className="divide-y divide-[#E2E6EC]">
                  {ABOUT_APPROACH_STEPS.map((step, idx) => (
                    <li key={step} className="py-1.5 sm:py-2 flex items-baseline gap-2.5 sm:gap-3">
                      <span className="text-[11px] sm:text-xs font-semibold text-[#1E40AF] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-[11px] sm:text-sm text-[#1F2937] leading-snug">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Workshop & Craftsmanship Photo */}
            <div className="lg:col-span-6">
              <div className="relative h-44 sm:h-64 lg:h-full lg:min-h-[340px] rounded-sm overflow-hidden border border-[#DCE1E8] bg-[#F4F6F8]">
                {!imageError ? (
                  <img
                    src={ABOUT_IMAGE}
                    alt="Barcha Glass and Aluminum workshop with aluminum frames and glass sheets"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full architectural-grid-pattern flex items-center justify-center p-6 text-center">
                    <div>
                      <p className="text-sm font-semibold text-[#111317]">
                        Glass &amp; Aluminum Workshop
                      </p>
                      <p className="text-xs text-[#6B7280] mt-1">
                        Custom cutting, framing, and fitting
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
