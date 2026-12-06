import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, LayoutGrid, List } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, type PortfolioProject, type ProjectCategory } from '../data/portfolioData';
import { useDirectionalReveal } from '../hooks/useDirectionalReveal';
import type { Lang } from './Navbar';

interface ProjectsSectionProps {
  lang: Lang;
}

type ViewMode = 'bento' | 'list' | 'loop';

function BentoProjectCard({
  project,
  lang,
  fullWidth,
  revealDir,
}: {
  project: PortfolioProject;
  lang: Lang;
  fullWidth: boolean;
  revealDir: 'left' | 'right';
}) {
  const slides =
    project.heroImages.length >= 3
      ? project.heroImages.slice(0, 3)
      : [...project.heroImages, ...Array(3 - project.heroImages.length).fill(project.heroImages[0])];

  const [slideIdx, setSlideIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!hovered) {
        setSlideIdx((prev) => (prev + 1) % slides.length);
      }
    }, 3800);
    return () => clearInterval(timer);
  }, [hovered, slides.length]);

  return (
    <article
      data-reveal={revealDir}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden bg-[#18140C] flex flex-col sm:block ${
        fullWidth ? 'md:col-span-2 sm:h-[460px] lg:h-[520px]' : 'col-span-1 sm:h-[420px] lg:h-[460px]'
      }`}
    >
      {/* Image Container: 16:10 stacked cleanly on mobile, full-bleed absolute on sm+ */}
      <Link to={`/work/${project.slug}`} className="relative block w-full aspect-[16/10] sm:aspect-auto sm:h-full overflow-hidden">
        {slides.map((src, i) => (
          <img
            key={`${project.slug}-${i}`}
            src={src}
            alt={`${project.title} preview ${i + 1}`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ${
              slideIdx === i ? 'opacity-100 scale-100 group-hover:scale-[1.03]' : 'opacity-0 scale-105'
            }`}
          />
        ))}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'linear-gradient(180deg, rgba(24,20,12,0.10) 0%, rgba(24,20,12,0.22) 55%, rgba(24,20,12,0.68) 100%)',
          }}
        />

        {/* Top-right index & category pill */}
        <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex items-center gap-1.5 sm:gap-2">
          <span className="bg-[#18140C]/85 backdrop-blur-sm text-[#FCEEE0] px-2 sm:px-2.5 py-1 font-mono text-[9px] sm:text-[10px] tracking-[0.14em] uppercase">
            {lang === 'fr' ? project.categoryLabel : project.categoryLabelEn}
          </span>
          <span className="bg-[#D4B3FF] text-[#18140C] px-2 py-1 font-mono text-[9px] sm:text-[10px] font-bold">
            {project.index}
          </span>
        </div>

        {/* Mobile progress bars pinned to bottom of image */}
        <div className="sm:hidden absolute bottom-2 inset-x-3 z-20 grid grid-cols-3 gap-1.5">
          {slides.map((_, idx) => (
            <span key={idx} className="h-[3px] bg-white/30 overflow-hidden">
              <span
                className={`block h-full transition-all duration-500 ${
                  slideIdx === idx ? 'w-full bg-[#D4B3FF]' : slideIdx > idx ? 'w-full bg-white/70' : 'w-0'
                }`}
              />
            </span>
          ))}
        </div>
      </Link>

      {/* Content Card: Stacked cleanly below image on mobile, floating espresso card on sm+ */}
      <div className="relative sm:absolute sm:bottom-6 sm:left-5 lg:bottom-7 lg:left-7 z-20 w-full sm:w-[calc(100%-2.5rem)] sm:max-w-[320px] bg-[#18140C] p-5 lg:p-6 text-[#FCEEE0] sm:shadow-2xl">
        <h3
          className={`font-display font-extrabold uppercase tracking-tight leading-none ${
            fullWidth ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl lg:text-2xl'
          }`}
        >
          {project.shortTitle}
        </h3>
        <p className="mt-1.5 font-serif italic text-base sm:text-lg text-[#FCEEE0]/80">
          {project.location} · {project.year}
        </p>
        <p className="mt-2 text-xs text-[#FCEEE0]/65 line-clamp-2">
          {lang === 'fr' ? project.subtitle : project.subtitleEn}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#D4B3FF] text-[#18140C] hover:bg-[#00FB96] transition-colors"
          >
            <span>{lang === 'fr' ? 'DÉCOUVRIR' : 'DISCOVER'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#FCEEE0]/75 hover:text-[#D4B3FF] underline underline-offset-4"
            >
              LIVE ↗
            </a>
          )}
        </div>
      </div>

      {/* Desktop 3 Segmented Horizontal Progress Bars Pinned to Bottom Edge */}
      <div className="hidden sm:grid absolute bottom-2.5 inset-x-7 z-20 grid-cols-3 gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setSlideIdx(idx)}
            aria-label={`Slide ${idx + 1}`}
            className="h-[3px] bg-white/30 overflow-hidden cursor-pointer"
          >
            <div
              className={`h-full transition-all duration-500 ${
                slideIdx === idx ? 'w-full bg-[#D4B3FF]' : slideIdx > idx ? 'w-full bg-white/70' : 'w-0'
              }`}
            />
          </button>
        ))}
      </div>
    </article>
  );
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('bento');
  const [hoveredSlug, setHoveredSlug] = useState<string>(PROJECTS[0].slug);
  const [loopIndex, setLoopIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useDirectionalReveal(sectionRef, [category, viewMode]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const filtered = category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const categories: { key: ProjectCategory; fr: string; en: string }[] = [
    { key: 'all', fr: `Tous (${PROJECTS.length})`, en: `All (${PROJECTS.length})` },
    { key: 'platforms', fr: 'Événements & CI/CD', en: 'Platforms & Events' },
    { key: 'ecommerce', fr: 'E-Commerce 3D', en: '3D E-Commerce' },
    { key: 'realtime', fr: 'Temps Réel & AIS', en: 'Real-Time & AIS' },
    { key: 'desktop', fr: 'Desktop Electron', en: 'Desktop Tools' },
    { key: 'academic', fr: 'Web, Mobile & ERP', en: 'Web & Mobile' },
  ];

  const isFullRow = (idx: number) => {
    if (category !== 'all') return idx === 0;
    return idx % 3 === 0;
  };

  const hoveredProject = filtered.find((p) => p.slug === hoveredSlug) || filtered[0];

  return (
    <section ref={sectionRef} id="projects" className="scroll-mt-20 bg-[#FCEEE0] text-[#18140C] py-16 sm:py-24 md:py-32 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#18140C]/15 pb-6 sm:pb-8">
          <div data-reveal="left">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#18140C]/65">
              04 // {lang === 'fr' ? 'PORTFOLIO SÉLECTIONNÉ' : 'SELECTED ENGINEERING WORK'}
            </p>
            <h2 className="mt-2 font-display text-[1.65rem] sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#18140C]">
              {lang === 'fr' ? 'NOS RÉALISATIONS' : 'SELECTED PROJECTS'}
            </h2>
          </div>

          <div data-reveal="right" className="flex items-center gap-1.5 sm:gap-2 self-start lg:self-end bg-[#18140C] p-1 text-[#FCEEE0]">
            {[
              { id: 'bento' as ViewMode, label: 'BENTO', Icon: LayoutGrid },
              { id: 'list' as ViewMode, label: 'LIST', Icon: List },
              { id: 'loop' as ViewMode, label: 'LOOP 3D', Icon: Layers },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setViewMode(id);
                  setLoopIndex(0);
                }}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  viewMode === id
                    ? 'bg-[#D4B3FF] text-[#18140C] font-bold'
                    : 'text-[#FCEEE0]/75 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="mt-5 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setCategory(cat.key);
                setLoopIndex(0);
              }}
              className={`px-3 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                category === cat.key
                  ? 'bg-[#18140C] text-[#FCEEE0] border-[#18140C]'
                  : 'border-[#18140C]/20 text-[#18140C]/75 hover:border-[#18140C]'
              }`}
            >
              {lang === 'fr' ? cat.fr : cat.en}
            </button>
          ))}
        </div>

        {viewMode === 'bento' && (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((project, idx) => {
              const full = isFullRow(idx);
              const revealDir: 'left' | 'right' = full
                ? idx % 2 === 0
                  ? 'left'
                  : 'right'
                : idx % 3 === 1
                ? 'left'
                : 'right';
              return (
                <BentoProjectCard
                  key={project.slug}
                  project={project}
                  lang={lang}
                  fullWidth={full}
                  revealDir={revealDir}
                />
              );
            })}
          </div>
        )}

        {viewMode === 'list' && (
          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col border-t border-[#18140C]/15">
              {filtered.map((project) => {
                const isActive = hoveredProject?.slug === project.slug;
                return (
                  <Link
                    key={project.slug}
                    to={`/work/${project.slug}`}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    className="group flex items-center justify-between gap-4 py-4 sm:py-5 border-b border-[#18140C]/15 transition-colors"
                  >
                    <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                      <span className="font-mono text-xs text-[#18140C]/45 shrink-0">{project.index}</span>
                      <span
                        className={`font-display text-xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight transition-all truncate ${
                          isActive ? 'text-[#18140C] sm:translate-x-2' : 'text-[#18140C]/55 sm:text-[#18140C]/35 group-hover:text-[#18140C]'
                        }`}
                      >
                        {project.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#18140C]/60">
                        {project.year}
                      </span>
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#18140C]/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {hoveredProject && (
              <div className="hidden lg:block lg:col-span-5 sticky top-28 bg-[#18140C] text-[#FCEEE0] p-5">
                <div className="aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={hoveredProject.heroImages[0]}
                    alt={hoveredProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#D4B3FF]">
                  <span>{lang === 'fr' ? hoveredProject.categoryLabel : hoveredProject.categoryLabelEn}</span>
                  <span>{hoveredProject.year}</span>
                </div>
                <p className="mt-2 font-serif italic text-xl">{lang === 'fr' ? hoveredProject.subtitle : hoveredProject.subtitleEn}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {hoveredProject.stack.slice(0, 6).map((t) => (
                    <span key={t} className="px-2 py-0.5 font-mono text-[10px] border border-[#FCEEE0]/20">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/work/${hoveredProject.slug}`}
                  className="mt-5 inline-flex items-center gap-2 bg-[#D4B3FF] text-[#18140C] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.18em] uppercase"
                >
                  <span>{lang === 'fr' ? 'VOIR L’ÉTUDE DE CAS' : 'VIEW CASE STUDY'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        )}

        {viewMode === 'loop' && (
          <div className="mt-10 sm:mt-12">
            <div
              className="relative h-[430px] sm:h-[520px] flex items-center justify-center overflow-hidden"
              style={{ perspective: '1400px' }}
            >
              {filtered.map((project, i) => {
                const offset = i - loopIndex;
                const abs = Math.abs(offset);
                if (abs > 2) return null;
                const step = isMobile ? 220 : 310;
                const translateX = offset * step;
                const translateZ = -abs * (isMobile ? 140 : 180);
                const rotateY = offset * (isMobile ? -12 : -18);
                const scale = offset === 0 ? 1 : 0.84;
                const opacity = offset === 0 ? 1 : Math.max(0.32, 0.78 - abs * 0.22);

                return (
                  <div
                    key={project.slug}
                    onClick={() => (offset === 0 ? null : setLoopIndex(i))}
                    style={{
                      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: 20 - abs,
                    }}
                    className="absolute w-[calc(100%-2.5rem)] max-w-[340px] sm:max-w-[400px] h-[390px] sm:h-[490px] bg-[#18140C] text-white transition-all duration-500 ease-out shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <img
                      src={project.heroImages[0]}
                      alt={project.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 45%, rgba(24,20,12,0.92) 100%)',
                      }}
                    />
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-white/90">
                      <span>{lang === 'fr' ? project.categoryLabel : project.categoryLabelEn}</span>
                      <span>{project.year}</span>
                    </div>
                    <div className="absolute bottom-5 inset-x-5">
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight leading-none">
                        {project.shortTitle}
                      </h3>
                      <p className="mt-2 text-xs text-white/75 line-clamp-2">
                        {lang === 'fr' ? project.subtitle : project.subtitleEn}
                      </p>
                      {offset === 0 && (
                        <Link
                          to={`/work/${project.slug}`}
                          className="mt-4 inline-flex items-center gap-2 bg-[#D4B3FF] text-[#18140C] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-[#00FB96] transition-colors"
                        >
                          <span>{lang === 'fr' ? 'OUVRIR' : 'OPEN CASE'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={() => setLoopIndex((i) => Math.max(0, i - 1))}
                disabled={loopIndex === 0}
                className="p-3 border border-[#18140C]/30 hover:bg-[#18140C] hover:text-[#FCEEE0] disabled:opacity-30 transition-colors cursor-pointer"
                aria-label="Previous"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs tracking-[0.2em]">
                {String(loopIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
              </span>
              <button
                onClick={() => setLoopIndex((i) => Math.min(filtered.length - 1, i + 1))}
                disabled={loopIndex === filtered.length - 1}
                className="p-3 border border-[#18140C]/30 hover:bg-[#18140C] hover:text-[#FCEEE0] disabled:opacity-30 transition-colors cursor-pointer"
                aria-label="Next"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
