import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, MessageCircle, X} from 'lucide-react';
import {
  PRIMARY_WHATSAPP_NUMBER,
  PROJECT_SLOTS,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
  type ProjectSlot,
} from '../data/businessData';
import {RevealSection} from './RevealSection';
import {InstagramColorIcon} from './SocialIcons';

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeProject: ProjectSlot | null =
    selectedIndex !== null ? PROJECT_SLOTS[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % PROJECT_SLOTS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + PROJECT_SLOTS.length) % PROJECT_SLOTS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section id="projects" className="scroll-mt-12 sm:scroll-mt-14 bg-white py-6 sm:py-11 lg:py-14">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <RevealSection>
          {/* Section Heading */}
          <div className="flex items-end justify-between gap-3 mb-3.5 sm:mb-6 pb-2.5 sm:pb-3.5 border-b border-[#E2E6EC]">
            <div className="max-w-2xl">
              <p className="text-[10px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#1E40AF] mb-1">
                Featured Work
              </p>
              <h2
                className="text-xl sm:text-3xl font-bold tracking-tight text-[#111317] leading-[1.15]"
                style={{textWrap: 'balance'}}
              >
                Our Work Speaks for Itself.
              </h2>
            </div>

            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              title="Instagram"
              className="inline-flex items-center justify-center p-1 sm:p-1.5 border border-[#DCE1E8] hover:border-[#94A3B8] bg-white rounded-sm transition-transform hover:scale-105 shrink-0"
            >
              <InstagramColorIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>

          {/* Balanced Picture-Only Gallery Grid: 3x4 mobile, 4x3 desktop */}
          <div className="grid grid-cols-3 lg:grid-cols-4 gap-1.5 sm:gap-3.5">
            {PROJECT_SLOTS.map((project, index) => (
              <article
                key={project.id}
                className="group border border-[#DCE1E8] bg-white rounded-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View gallery photo: ${project.title}`}
                  className="w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF]"
                >
                  <div className="aspect-[4/3] w-full bg-[#F1F5F9] overflow-hidden flex items-center justify-center text-center">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="text-[10px] sm:text-xs font-medium text-[#64748B] px-1.5">
                        Photo · {project.slotCode}
                      </span>
                    )}
                  </div>
                </button>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>

      {/* Lightbox Modal Viewer */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery item ${activeProject.slotCode}`}
          className="fixed inset-0 z-50 bg-[#0B0D11]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white border border-[#CBD5E1] rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-3.5 py-2 sm:px-4 sm:py-2.5 border-b border-[#E2E6EC] bg-[#F8FAFC]">
              <div className="text-xs font-medium text-[#475569]">
                {activeProject.slotCode}
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + PROJECT_SLOTS.length) % PROJECT_SLOTS.length,
                    )
                  }
                  aria-label="Previous photo"
                  className="w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center border border-[#CBD5E1] text-[#111317] hover:bg-white rounded-sm transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? null : (prev + 1) % PROJECT_SLOTS.length,
                    )
                  }
                  aria-label="Next photo"
                  className="w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center border border-[#CBD5E1] text-[#111317] hover:bg-white rounded-sm transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo viewer"
                  className="w-7 h-7 sm:w-8 sm:h-8 inline-flex items-center justify-center bg-[#111317] text-white hover:bg-[#1F2937] rounded-sm transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="aspect-[4/3] sm:aspect-[16/9] w-full bg-[#111317] border-b border-[#E2E6EC] flex items-center justify-center overflow-hidden">
              {activeProject.imageUrl ? (
                <img
                  src={activeProject.imageUrl}
                  alt={activeProject.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <p className="text-xs sm:text-sm font-medium text-slate-400 px-4 text-center">
                  Photo · {activeProject.slotCode}
                </p>
              )}
            </div>

            <div className="p-3 sm:p-4 flex items-center justify-end gap-2">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center p-1.5 border border-[#CBD5E1] hover:border-[#111317] rounded-sm transition-colors"
              >
                <InstagramColorIcon className="w-5 h-5" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  PRIMARY_WHATSAPP_NUMBER,
                  'Hello Barcha Glass & Aluminum Works, I would like to inquire about a project similar to your gallery work.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#1E40AF] to-[#0284C7] rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
