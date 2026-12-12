import {WORKFLOW_STEPS} from '../data/businessData';
import {RevealSection} from './RevealSection';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-12 sm:scroll-mt-14 bg-[#111317] text-white py-6 sm:py-10 lg:py-12 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
            {/* Heading on the left side */}
            <div className="lg:col-span-3">
              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#7DD3FC] mb-1">
                How We Work
              </p>
              <h2
                className="text-lg sm:text-2xl font-bold tracking-tight text-white leading-[1.18]"
                style={{textWrap: 'balance'}}
              >
                From Concept to Installation
              </h2>
            </div>

            {/* Compact side-by-side steps with simple round bullets */}
            <div className="lg:col-span-9 relative grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-3.5 sm:gap-5">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-1.5 left-1.5 right-6 h-px bg-white/20"
              />

              {WORKFLOW_STEPS.map((step) => (
                <div key={step.title} className="relative pt-3.5 sm:pt-5 flex flex-col">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#38BDF8] ring-4 ring-[#111317]"
                  />
                  <h3 className="text-xs sm:text-base font-bold text-white tracking-tight mb-0.5 sm:mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-slate-300 leading-snug sm:leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
