import {useState} from 'react';
import {SERVICES, type ServiceItem} from '../data/businessData';
import {RevealSection} from './RevealSection';

function ServiceCard({service}: {service: ServiceItem}) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group bg-white border border-[#DCE1E8] rounded-sm overflow-hidden flex flex-col">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#E5E7EB] border-b border-[#DCE1E8]">
        {!imageError ? (
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full architectural-grid-pattern flex items-center justify-center p-3 text-center">
            <span className="text-xs sm:text-sm font-semibold text-[#111317]">{service.title}</span>
          </div>
        )}
      </div>

      <div className="p-2.5 sm:p-4 flex items-baseline gap-1.5 sm:gap-2">
        <span className="text-[11px] sm:text-xs font-semibold text-[#1E40AF] tabular-nums shrink-0">
          {service.number}.
        </span>
        <h3 className="text-xs sm:text-sm lg:text-base font-bold tracking-tight text-[#111317] leading-snug">
          {service.title}
        </h3>
      </div>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-12 sm:scroll-mt-14 bg-[#F4F6F8] py-6 sm:py-11 lg:py-14 border-b border-[#E2E6EC] services-dot-pattern"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-2xl mb-3.5 sm:mb-6 lg:mb-8">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#C4B5FD] mb-1">
              Our Services
            </p>
            <h2
              className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-[1.15]"
              style={{textWrap: 'balance'}}
            >
              What We Do
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {SERVICES.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
