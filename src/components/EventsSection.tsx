import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EVENTS_SHOWCASE } from '../data/portfolioData';
import { useDirectionalReveal } from '../hooks/useDirectionalReveal';
import type { Lang } from './Navbar';

interface EventsSectionProps {
  lang: Lang;
}

type EventFilter = 'all' | 'summits' | 'community';

const SUMMIT_IDS = new Set(['ciem', 'abm', 'adf']);

export function EventsSection({ lang }: EventsSectionProps) {
  const [filter, setFilter] = useState<EventFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(EVENTS_SHOWCASE[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  useDirectionalReveal(sectionRef);

  const visibleEvents =
    filter === 'all'
      ? EVENTS_SHOWCASE
      : filter === 'summits'
      ? EVENTS_SHOWCASE.filter((e) => SUMMIT_IDS.has(e.id))
      : EVENTS_SHOWCASE.filter((e) => !SUMMIT_IDS.has(e.id));

  const activeEvent = visibleEvents.find((e) => e.id === selectedId) || visibleEvents[0];
  const activeIdx = visibleEvents.findIndex((e) => e.id === activeEvent.id);

  const handleFilterChange = (next: EventFilter) => {
    setFilter(next);
    const list =
      next === 'all'
        ? EVENTS_SHOWCASE
        : next === 'summits'
        ? EVENTS_SHOWCASE.filter((e) => SUMMIT_IDS.has(e.id))
        : EVENTS_SHOWCASE.filter((e) => !SUMMIT_IDS.has(e.id));
    if (list.length > 0 && !list.some((e) => e.id === selectedId)) {
      setSelectedId(list[0].id);
    }
  };

  return (
    <section ref={sectionRef} id="events" className="scroll-mt-20 w-full overflow-hidden">
      {/* ==================== CHAPTER 1: GALLERY WHITE TRIPTYCH (sobha-privy-collection.com) ==================== */}
      <div className="bg-white text-[#0A0A0A] pt-16 sm:pt-24 md:pt-32 pb-16 sm:pb-20 px-4 sm:px-8">
        <div data-reveal="up" className="max-w-[1380px] mx-auto text-center">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-black/60">
            {lang === 'fr' ? 'UNE COLLECTION SÉLECTIONNÉE' : 'A HANDPICKED COLLECTION'}
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-6xl md:text-7xl tracking-tight leading-[1.04] text-[#0A0A0A] font-normal">
            <span className="italic block text-2xl sm:text-5xl text-black/75 mb-1">
              {lang === 'fr' ? 'L’art de' : 'The art of'}
            </span>
            {lang === 'fr' ? 'L’EXPÉRIENCE ÉVÉNEMENTIELLE' : 'SHAPING LIVE EVENTS'}
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-black/65">
            {lang === 'fr'
              ? 'Des conférences internationales GTS (Alger, Barcelone) aux hackathons majeurs pilotés avec le Club Scientifique de l’ESI (CSE).'
              : 'From international business summits engineered for GTS (Algiers, Barcelona) to flagship national hackathons led with CSE Club at ESI.'}
          </p>
        </div>

        {/* Staggered Architectural Triptych */}
        <div className="mt-12 sm:mt-14 max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center">
          <div data-reveal="left" className="md:col-span-3 md:translate-y-10 overflow-hidden bg-neutral-100">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/legacy/events/Haick24.JPG"
                alt="HAICK 24 ESI Hackathon"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="py-2.5 px-1 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-black/65">
              <span>HAICK 24</span>
              <span>CSE · ESI</span>
            </div>
          </div>

          <div data-reveal="up" className="md:col-span-6 overflow-hidden bg-neutral-100">
            <div className="aspect-[16/11] overflow-hidden">
              <img
                src="/screenshots/ciem/thumbnail.jpg"
                alt="CIEM 2026 International Conference"
                loading="lazy"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="py-3 px-1 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-black/75">
              <span>CIEM 2026 — HYATT REGENCY ALGIERS</span>
              <span>GTS × WTCA</span>
            </div>
          </div>

          <div data-reveal="right" className="md:col-span-3 md:translate-y-10 overflow-hidden bg-neutral-100">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/legacy/events/Devfest25.JPG"
                alt="DevFest Algiers"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="py-2.5 px-1 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-black/65">
              <span>DEVFEST ALGIERS</span>
              <span>COMMUNITY</span>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== CHAPTER 2: EDITORIAL SPOTLIGHT STAGE & CHRONOLOGICAL ARCHIVE ==================== */}
      <div className="relative bg-[#000000] text-white sobha-ribbon py-16 sm:py-24 md:py-28 px-4 sm:px-8 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto relative z-10">
          {/* Header + Category Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/12 pb-8">
            <div data-reveal="left">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#00FB96]">
                05 // {lang === 'fr' ? 'CHRONOLOGIE & COMMUNAUTÉ' : 'EVENTS & COMMUNITY ARCHIVE'}
              </p>
              <h3 className="mt-2 font-display text-[1.7rem] sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-white">
                <span className="font-serif italic font-normal text-2xl sm:text-4xl text-[#D4B3FF] block mb-1">
                  {lang === 'fr' ? 'Les moments forts' : 'The live'}
                </span>
                {lang === 'fr' ? 'ÉVÉNEMENTS' : 'EXPERIENCES'}
              </h3>
            </div>

            <div data-reveal="right" className="flex flex-wrap gap-2">
              {[
                { key: 'all' as EventFilter, fr: `Tous (${EVENTS_SHOWCASE.length})`, en: `All (${EVENTS_SHOWCASE.length})` },
                { key: 'summits' as EventFilter, fr: 'Conférences & B2B (3)', en: 'International Summits (3)' },
                { key: 'community' as EventFilter, fr: 'Hackathons & CSE (5)', en: 'Hackathons & CSE (5)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => handleFilterChange(tab.key)}
                  className={`px-3.5 py-2 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                    filter === tab.key
                      ? 'bg-[#00FB96] text-black border-[#00FB96] font-bold'
                      : 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
                  }`}
                >
                  {lang === 'fr' ? tab.fr : tab.en}
                </button>
              ))}
            </div>
          </div>

          {/* Split Stage: Interactive Index Left (5 cols) + Spotlight Frame & Filmstrip Right (7 cols) */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Spotlight Frame + Filmstrip (Shown first on mobile for immediate visual impact) */}
            <div data-reveal="right" className="lg:col-span-7 lg:order-2 flex flex-col gap-4">
              <div className="relative border border-white/15 bg-[#0B0B0F] overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    key={activeEvent.id}
                    src={activeEvent.image}
                    alt={activeEvent.title}
                    className="w-full h-full object-cover object-center transition-all duration-500"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.75) 100%)',
                    }}
                  />

                  {/* Top metadata badges */}
                  <div className="absolute top-3 sm:top-4 inset-x-3 sm:inset-x-4 flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] tracking-[0.16em] uppercase">
                    <span className="bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-white">
                      {lang === 'fr' ? activeEvent.category : activeEvent.categoryEn}
                    </span>
                    <span className="bg-[#00FB96] text-black px-2.5 py-1 font-bold">
                      {activeEvent.tag}
                    </span>
                  </div>

                  {/* Bottom-left counter */}
                  <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 font-mono text-[10px] tracking-[0.2em] text-white/80 bg-black/70 px-2.5 py-1">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(visibleEvents.length).padStart(2, '0')}
                  </div>
                </div>

                {/* Editorial Details Panel cleanly BELOW image (never hides faces/screenshots) */}
                <div className="p-5 sm:p-7 border-t border-white/12 bg-[#09090D]">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#D4B3FF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#00FB96]" />
                      <span>{activeEvent.year}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#00FB96]" />
                      <span>{activeEvent.location}</span>
                    </span>
                    <span className="text-white/60">• {lang === 'fr' ? activeEvent.role : activeEvent.roleEn}</span>
                  </div>

                  <h4 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                    {activeEvent.title}
                  </h4>
                  <p className="mt-2 text-sm sm:text-base text-white/75 leading-relaxed">
                    {lang === 'fr' ? activeEvent.description : activeEvent.descriptionEn}
                  </p>

                  {(activeEvent.slugLink || activeEvent.url) && (
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {activeEvent.slugLink && (
                        <Link
                          to={activeEvent.slugLink}
                          className="inline-flex items-center gap-2 bg-[#00FB96] text-black px-4 py-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-white transition-colors"
                        >
                          <span>{lang === 'fr' ? 'VOIR L’ÉTUDE DE CAS' : 'VIEW CASE STUDY'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      {activeEvent.url && (
                        <a
                          href={activeEvent.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 border border-white/25 px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase text-white hover:border-[#D4B3FF] hover:text-[#D4B3FF] transition-colors"
                        >
                          <span>{lang === 'fr' ? 'SITE EN LIGNE' : 'LIVE SITE'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive Thumbnail Filmstrip */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {visibleEvents.map((ev) => {
                  const selected = ev.id === activeEvent.id;
                  return (
                    <button
                      key={ev.id}
                      onClick={() => setSelectedId(ev.id)}
                      className={`group relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                        selected
                          ? 'border-[#00FB96] ring-1 ring-[#00FB96] opacity-100 scale-[1.03]'
                          : 'border-white/15 opacity-50 hover:opacity-90 hover:border-white/40'
                      }`}
                      title={ev.title}
                      aria-label={ev.title}
                    >
                      <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Chronological Event Ledger (Left 5 cols) */}
            <div data-reveal="left" className="lg:col-span-5 lg:order-1 flex flex-col border-t border-white/15">
              {visibleEvents.map((ev, idx) => {
                const isSelected = ev.id === activeEvent.id;
                return (
                  <button
                    key={ev.id}
                    onClick={() => setSelectedId(ev.id)}
                    onMouseEnter={() => setSelectedId(ev.id)}
                    className={`group relative w-full text-left py-4 px-3 sm:px-4 border-b border-white/12 transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    {/* Active mint edge bar */}
                    <span
                      className={`absolute left-0 inset-y-0 w-[3px] transition-all ${
                        isSelected ? 'bg-[#00FB96]' : 'bg-transparent group-hover:bg-white/25'
                      }`}
                    />

                    <div className="flex items-baseline gap-3.5 min-w-0 pl-1">
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          isSelected ? 'text-[#00FB96] font-bold' : 'text-white/40'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight truncate transition-colors ${
                            isSelected ? 'text-white' : 'text-white/65 group-hover:text-white'
                          }`}
                        >
                          {ev.title}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-white/45 truncate">
                          {ev.location} · {lang === 'fr' ? ev.role : ev.roleEn}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 border ${
                          isSelected
                            ? 'border-[#00FB96]/50 text-[#00FB96]'
                            : 'border-white/15 text-white/45'
                        }`}
                      >
                        {ev.year}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected
                            ? 'text-[#00FB96] translate-x-0.5 -translate-y-0.5'
                            : 'text-white/30 group-hover:text-white/70'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
