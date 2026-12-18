import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import type { Lang } from '../components/Navbar';
import { useDirectionalReveal } from '../hooks/useDirectionalReveal';

interface ProjectDetailPageProps {
  lang: Lang;
}

export function ProjectDetailPage({ lang }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : PROJECTS[0];
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const allImages = project.gallerySections.flatMap((s) => s.images);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useDirectionalReveal(pageRef, [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % allImages.length));
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i === null ? null : (i - 1 + allImages.length) % allImages.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, allImages.length]);

  let flatCursor = 0;

  return (
    <div ref={pageRef} className="relative min-h-screen bg-[#222228] text-[#F3F2F9] pt-[76px] overflow-hidden">
      {/* Soft radial brand glow behind hero & title (itssharl.ee/work/act-responsable) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-35"
        style={{
          background: `radial-gradient(circle 750px at 50% 24%, ${project.accentColor}, transparent 70%)`,
        }}
      />
      <div className="film-grain fixed inset-0 z-0" />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-10">
        {/* ==================== ROUNDED-BOTTOM HERO COVER CARD (itssharl.ee) ==================== */}
        <div
          className="w-full overflow-hidden rounded-b-[28px] sm:rounded-b-[36px] shadow-[0_30px_90px_rgba(0,0,0,0.65)] border border-t-0 border-white/15 bg-[#121216]"
          style={{ boxShadow: `0 28px 90px -20px ${project.accentColor}55` }}
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-black">
            <img
              src={project.heroImages[0]}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* ==================== TITLE + HAIRLINE + 2-COL METADATA & NARRATIVE ==================== */}
        <div className="mt-12 sm:mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1
              className="font-display text-3xl sm:text-5xl md:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[1.02] break-words"
              style={{ color: project.accentSoft }}
            >
              {project.title}
            </h1>
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-white/50">
              {project.index} / {String(PROJECTS.length).padStart(2, '0')} · {project.status}
            </span>
          </div>

          <div className="mt-5 h-[1px] w-full bg-white/20" />

          {/* 2-Column Split Below Divider */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left (~42%): Metadata Key-Value Table */}
            <div data-reveal="left" className="lg:col-span-5 space-y-5 text-sm">
              {[
                { label: lang === 'fr' ? 'CATÉGORIE' : 'CATEGORY', value: lang === 'fr' ? project.categoryLabel : project.categoryLabelEn },
                { label: lang === 'fr' ? 'ANNÉE' : 'YEAR', value: project.year },
                { label: lang === 'fr' ? 'RÔLE' : 'ROLE', value: lang === 'fr' ? project.role : project.roleEn },
                { label: 'CLIENT', value: project.client },
                { label: 'STACK', value: project.stack.join(' · ') },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-12 gap-3 items-baseline">
                  <div
                    className="col-span-4 font-display text-xs font-bold tracking-[0.14em] uppercase"
                    style={{ color: project.accentSoft }}
                  >
                    {row.label}
                  </div>
                  <div className="col-span-8 text-white/90 leading-relaxed">{row.value}</div>
                </div>
              ))}
            </div>

            {/* Right (~58%): Narrative + Links */}
            <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-5 text-[15px] sm:text-base leading-relaxed text-white/85">
              <p className="text-lg sm:text-xl text-white font-medium">
                {lang === 'fr' ? project.summary : project.summaryEn}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-white/10 bg-white/[0.03] p-4">
                  <div
                    className="font-mono text-[10px] tracking-[0.18em] uppercase mb-2"
                    style={{ color: project.accentSoft }}
                  >
                    {lang === 'fr' ? 'DÉFI TECHNIQUE' : 'THE CHALLENGE'}
                  </div>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {lang === 'fr' ? project.challenge : project.challengeEn}
                  </p>
                </div>
                <div className="border border-white/10 bg-white/[0.03] p-4">
                  <div
                    className="font-mono text-[10px] tracking-[0.18em] uppercase mb-2"
                    style={{ color: project.accentSoft }}
                  >
                    {lang === 'fr' ? 'ARCHITECTURE & SOLUTION' : 'ARCHITECTURE & SOLUTION'}
                  </div>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {lang === 'fr' ? project.solution : project.solutionEn}
                  </p>
                </div>
              </div>

              {/* Action Links (itssharl.ee ↗ view the website) */}
              <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs tracking-[0.16em] uppercase">
                {project.confidential ? (
                  <span className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-3.5 py-2 text-white/75">
                    <Lock className="w-3.5 h-3.5" style={{ color: project.accentSoft }} />
                    <span>{lang === 'fr' ? 'CONFIDENTIEL — LIENS PRIVÉS' : 'CONFIDENTIAL — PRIVATE LINKS'}</span>
                  </span>
                ) : (
                  <>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-white hover:text-[#00FB96] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                        <span>{lang === 'fr' ? 'VOIR LE SITE EN LIGNE' : 'VIEW THE WEBSITE'}</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-[#D4B3FF] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                        <span>{lang === 'fr' ? 'CODE SOURCE GITHUB' : 'GITHUB REPOSITORY'}</span>
                      </a>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 border-y border-white/15 py-6">
            {project.metrics.map((m) => (
              <div key={m.value}>
                <div className="font-display text-xl sm:text-3xl font-extrabold break-words" style={{ color: project.accentSoft }}>
                  {m.value}
                </div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.16em] uppercase text-white/60">
                  {lang === 'fr' ? m.label : m.labelEn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== CENTERED GALLERY SPREADS (itssharl.ee rhythm) ==================== */}
        <div className="mt-20 space-y-20 pb-24">
          {project.gallerySections.map((sec) => (
            <section key={sec.label}>
              <h2 className="text-center font-display text-sm sm:text-base font-bold tracking-[0.22em] uppercase text-white/90 mb-8">
                {lang === 'fr' ? sec.label : sec.labelEn}
              </h2>

              <div
                className={
                  sec.layout === 'grid' && sec.images.length > 1
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'space-y-8 max-w-4xl mx-auto'
                }
              >
                {sec.images.map((img, imgIdx) => {
                  const idx = flatCursor++;
                  return (
                    <figure
                      key={img.src}
                      data-reveal={imgIdx % 2 === 0 ? 'left' : 'right'}
                      onClick={() => setLightboxIdx(idx)}
                      className="group relative border border-white/12 bg-[#141418] overflow-hidden cursor-zoom-in"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                        <img
                          src={img.src}
                          alt={lang === 'fr' ? img.caption : img.captionEn}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                      <figcaption className="px-4 py-3 flex items-center justify-between gap-3 border-t border-white/10 font-mono text-[11px] text-white/75">
                        <span>{lang === 'fr' ? img.caption : img.captionEn}</span>
                        <Maximize2 className="w-3.5 h-3.5 shrink-0 text-white/40 group-hover:text-white transition-colors" />
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* ==================== NEXT PROJECT NAVIGATION (itssharl.ee exact bottom bar) ==================== */}
        <div className="border-t border-white/20 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            onClick={() => navigate(`/work/${prevProject.slug}`)}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-white/65 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{prevProject.shortTitle}</span>
          </button>

          <Link
            to="/"
            className="h-3.5 w-3.5 rounded-full transition-transform hover:scale-125"
            style={{ backgroundColor: project.accentSoft }}
            title={lang === 'fr' ? 'Retour accueil' : 'Back home'}
          />

          <button
            onClick={() => navigate(`/work/${nextProject.slug}`)}
            className="inline-flex items-center gap-3 font-display text-lg sm:text-xl uppercase tracking-tight cursor-pointer group"
          >
            <span className="font-mono text-xs tracking-[0.16em] text-white/60 group-hover:text-white">
              → {lang === 'fr' ? 'projet suivant' : 'next project'}
            </span>
            <span className="font-extrabold" style={{ color: nextProject.accentSoft }}>
              {nextProject.shortTitle}
            </span>
            <ArrowRight className="w-4 h-4 text-white/60 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* ==================== FULLSCREEN LIGHTBOX ==================== */}
      {lightboxIdx !== null && allImages[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[130] bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 p-2.5 border border-white/25 text-white hover:border-[#00FB96] hover:text-[#00FB96] cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-6xl w-full flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLightboxIdx((lightboxIdx - 1 + allImages.length) % allImages.length)}
                className="hidden sm:flex p-3 border border-white/20 text-white hover:border-[#00FB96] cursor-pointer"
                aria-label="Previous image"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex-1 border border-white/15 bg-[#0a0a0c]">
                <img
                  src={allImages[lightboxIdx].src}
                  alt={allImages[lightboxIdx].caption}
                  className="w-full max-h-[75vh] sm:max-h-[80vh] object-contain"
                />
                <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-white/80">
                  <span>{lang === 'fr' ? allImages[lightboxIdx].caption : allImages[lightboxIdx].captionEn}</span>
                  <span className="text-white/50 shrink-0">
                    {lightboxIdx + 1} / {allImages.length}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setLightboxIdx((lightboxIdx + 1) % allImages.length)}
                className="hidden sm:flex p-3 border border-white/20 text-white hover:border-[#00FB96] cursor-pointer"
                aria-label="Next image"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex sm:hidden items-center justify-center gap-4">
              <button
                onClick={() => setLightboxIdx((lightboxIdx - 1 + allImages.length) % allImages.length)}
                className="px-4 py-2 border border-white/25 text-white font-mono text-xs"
              >
                ← PREV
              </button>
              <button
                onClick={() => setLightboxIdx((lightboxIdx + 1) % allImages.length)}
                className="px-4 py-2 border border-white/25 text-white font-mono text-xs"
              >
                NEXT →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
