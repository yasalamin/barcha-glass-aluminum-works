import {UserRound} from 'lucide-react';
import {OWNER_SLOTS} from '../data/businessData';
import {RevealSection} from './RevealSection';

export function OwnersSection() {
  return (
    <section
      id="team"
      className="scroll-mt-12 sm:scroll-mt-14 bg-[#F4F6F8] py-6 sm:py-11 lg:py-14 border-y border-[#E2E6EC] services-dot-pattern"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="text-center max-w-xl mx-auto mb-4 sm:mb-7">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#C4B5FD] mb-1">
              Meet the Owners
            </p>
            <h2
              className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-[1.15]"
              style={{textWrap: 'balance'}}
            >
              The People Behind the Craft.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-10 max-w-sm sm:max-w-lg mx-auto">
            {OWNER_SLOTS.map((owner) => (
              <article key={owner.id} className="flex flex-col items-center text-center">
                {/* Circular Portrait Placeholder */}
                <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-full bg-white border-2 border-[#DCE1E8] shadow-sm overflow-hidden mb-2 sm:mb-3">
                  {owner.imageUrl ? (
                    <img
                      src={owner.imageUrl}
                      alt={`${owner.name}, Owner of Barcha Glass & Aluminum Works`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full architectural-grid-pattern bg-[#F1F5F9] flex flex-col items-center justify-center p-2">
                      <UserRound className="w-6 h-6 sm:w-8 sm:h-8 text-[#64748B]" aria-hidden="true" />
                    </div>
                  )}
                </div>

                {/* Owner Name Only */}
                <h3 className="text-xs sm:text-base font-bold text-white tracking-tight">
                  {owner.name}
                </h3>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
