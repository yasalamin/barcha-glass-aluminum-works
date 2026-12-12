import {
  Building2,
  Layers,
  MapPin,
  Ruler,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import {WHY_CHOOSE_US} from '../data/businessData';
import {RevealSection} from './RevealSection';

function StrengthIcon({name}: {name: (typeof WHY_CHOOSE_US)[number]['iconName']}) {
  const iconClass = 'w-4 h-4 sm:w-5 sm:h-5 text-[#1E40AF]';
  switch (name) {
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={iconClass} aria-hidden="true" />;
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="scroll-mt-12 sm:scroll-mt-14 bg-white py-6 sm:py-11 lg:py-14 border-b border-[#E2E6EC]"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-2xl mb-3.5 sm:mb-6 lg:mb-8">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#1E40AF] mb-1">
              Why Choose Us
            </p>
            <h2
              className="text-xl sm:text-3xl font-bold tracking-tight text-[#111317] leading-[1.15]"
              style={{textWrap: 'balance'}}
            >
              Why Barcha Glass &amp; Aluminum Works?
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E6EC]">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="p-3 sm:p-5 border-r border-b border-[#E2E6EC] bg-white hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="w-7 h-7 sm:w-9 sm:h-9 border border-[#DCE1E8] bg-[#F4F6F8] flex items-center justify-center rounded-sm mb-2 sm:mb-3.5">
                  <StrengthIcon name={item.iconName} />
                </div>
                <h3 className="text-xs sm:text-base font-bold text-[#111317] tracking-tight leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-[#4B5563] leading-snug sm:leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
