import { useRef } from 'react';
import { EVENTS_SHOWCASE } from '../data/portfolioData';
import { useDirectionalReveal } from '../hooks/useDirectionalReveal';
import type { Lang } from './Navbar';

interface EventsSectionProps {
  lang: Lang;
}

export function EventsSection({ lang }: EventsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useDirectionalReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="events"
      className="scroll-mt-20 relative bg-[#000000] text-white sobha-ribbon py-16 sm:py-24 md:py-28 px-4 sm:px-8 border-t border-white/10 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div data-reveal="left" className="border-b border-white/12 pb-8">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#00FB96]">
            05 // {lang === 'fr' ? 'GALERIE & COMMUNAUTÉ' : 'EVENTS GALLERY'}
          </p>
          <h2 className="mt-2 font-display text-[1.7rem] sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-white">
            {lang === 'fr' ? 'ÉVÉNEMENTS' : 'EVENTS'}
          </h2>
        </div>

        {/* Pure Photo Gallery — Hover shows ONLY the event name */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {EVENTS_SHOWCASE.map((ev) => (
            <div
              key={ev.id}
              tabIndex={0}
              className="group relative break-inside-avoid overflow-hidden border border-white/12 bg-[#0B0B0F] focus:outline-none"
            >
              <img
                src={ev.image}
                alt={ev.title}
                loading="lazy"
                className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 p-4 text-center">
                <span className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white">
                  {ev.title}
                </span>
                {ev.date && (
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#00FB96]">
                    {lang === 'fr' ? ev.date : ev.dateEn || ev.date}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
