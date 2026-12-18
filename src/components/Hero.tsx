import { ArrowDown, ArrowUpRight, Globe, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';
import type { Lang } from './Navbar';

interface HeroProps {
  lang: Lang;
  ready: boolean;
}

export function Hero({ lang, ready }: HeroProps) {
  const [cardVisible, setCardVisible] = useState(true);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 55, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' }
      );
      gsap.fromTo(
        metaRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, delay: 0.2, ease: 'power3.out' }
      );
      gsap.fromTo(
        portraitRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 0.36, duration: 1.4, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#000000] text-white overflow-hidden flex flex-col justify-center items-center pt-24 pb-12 px-4 sm:px-10 lg:px-16"
    >
      {/* Atmospheric monochrome portrait silhouette inspired by hobro.digital */}
      <div
        ref={portraitRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
      >
        <div className="relative w-[min(620px,92vw)] h-[min(760px,84vh)] overflow-hidden">
          <img
            src={PROFILE.photo}
            alt={PROFILE.fullName}
            className="w-full h-full object-cover object-top grayscale contrast-125 brightness-75"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.72) 55%, #000000 82%)',
            }}
          />
        </div>
      </div>

      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0" />

      {/* Centerpiece massive edge-to-edge uppercase wordmark (hobro.digital) */}
      <div className="relative z-10 w-full flex flex-col items-center text-center my-auto py-8">
        <h1
          ref={titleRef}
          className="font-display font-extrabold uppercase text-white tracking-[-0.04em] leading-[0.92] select-none w-full text-center"
          style={{ fontSize: 'clamp(1.75rem, 7.4vw, 8.2rem)' }}
        >
          <span className="block">ISSAM</span>
          <span className="block">BOUSSEBATA</span>
        </h1>

        {/* Centered 3-line monospace micro-stack + wireframe globe */}
        <div
          ref={metaRef}
          className="mt-6 sm:mt-7 flex flex-col items-center gap-1.5 font-mono text-[9.5px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.22em] uppercase text-white/85 px-2"
        >
          <p>{lang === 'fr' ? "CTO @ GLOBAL TRADE SUPPORT • DÉVELOPPEUR WEB & SPÉCIALISTE SEO" : 'CTO @ GLOBAL TRADE SUPPORT • WEB DEVELOPER & SEO SPECIALIST'}</p>
          <p className="text-white/65">STATE ENGINEER &amp; MSc CS (ESI) • EX-CSE PRESIDENT</p>
          <p className="text-[#00FB96]">ALGIERS, ALGERIA • EST. 2021</p>
          <div className="mt-3 text-white/65">
            <Globe className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.2] animate-spin-slow" />
          </div>
        </div>
      </div>

      {/* Bottom-left quick scroll anchor */}
      <button
        onClick={() => scrollTo('about')}
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-7 left-6 z-20 font-mono text-[11px] tracking-[0.18em] uppercase text-white/60 hover:text-[#00FB96] transition-colors cursor-pointer"
      >
        <ArrowDown className="w-3.5 h-3.5" />
        <span>{lang === 'fr' ? 'DÉFILER' : 'SCROLL'}</span>
      </button>

      {/* Floating Bottom-Right Frosted Grain Glass Card (flows cleanly below hero text on mobile) */}
      {cardVisible && (
        <div className="hobro-glass relative mt-6 sm:mt-0 sm:absolute sm:bottom-6 sm:right-8 z-30 w-full max-w-[335px] rounded-[12px] p-4 text-[#111111]">
          <div className="flex items-start justify-between gap-3">
            <p className="font-mono text-[10px] leading-[1.45] tracking-[0.06em] uppercase font-medium">
              {lang === 'fr'
                ? 'EXPLOREZ MES 13 PROJETS FULL-STACK, WEBGL 3D, AIS & DESKTOP'
                : 'DISCOVER HOW I BUILD — 13 FULL-STACK, 3D & REAL-TIME SYSTEMS'}
            </p>
            <button
              onClick={() => setCardVisible(false)}
              className="shrink-0 w-6 h-6 rounded-full border border-black/30 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-black text-white px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase hover:bg-[#00FB96] hover:text-black transition-colors cursor-pointer"
            >
              <span>{lang === 'fr' ? 'VOIR LES PROJETS' : 'EXPLORE WORK'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-1 rounded-full border border-black/30 px-3 py-2 font-mono text-[10px] tracking-[0.14em] uppercase hover:bg-black/10 transition-colors cursor-pointer"
            >
              <span>CONTACT</span>
            </button>
          </div>
        </div>
      )}

      {/* Right-Edge Vertical Badge Tab (hobro.digital signature, hidden on <1024px) */}
      <div className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 bg-[#111111] border border-r-0 border-white/15 px-2 py-4 flex-col items-center gap-2">
        <span className="font-display font-bold text-xs text-white">IB.</span>
        <span
          className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/60"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Portfolio 2026
        </span>
      </div>
    </section>
  );
}
