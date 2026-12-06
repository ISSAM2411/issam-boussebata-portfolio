import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [done, setDone] = useState(false);
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEMS');
  const overlayRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerLineRef = useRef<HTMLDivElement>(null);
  const totemRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (
      !overlayRef.current ||
      !topCurtainRef.current ||
      !bottomCurtainRef.current ||
      !centerLineRef.current ||
      !totemRef.current ||
      !lettersRef.current ||
      !metaRef.current
    ) {
      return;
    }

    document.body.style.overflow = 'hidden';
    const counter = { val: 0 };

    const ctx = gsap.context(() => {
      const chars = lettersRef.current ? Array.from(lettersRef.current.querySelectorAll('.loader-char')) : [];

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setDone(true);
          onCompleteRef.current?.();
        },
      });

      tl.fromTo(
        totemRef.current,
        { scale: 0.75, opacity: 0, rotate: -45 },
        { scale: 1, opacity: 1, rotate: 45, duration: 0.55, ease: 'power3.out' }
      )
        .fromTo(
          chars,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.04, duration: 0.45, ease: 'power3.out' },
          '-=0.3'
        )
        .to(
          counter,
          {
            val: 100,
            duration: 1.35,
            ease: 'power2.inOut',
            onUpdate: () => {
              const v = Math.round(counter.val);
              setPercent(v);
              if (v < 35) setStatusText('INITIALIZING SYSTEMS');
              else if (v < 70) setStatusText('LOADING 11 CASE STUDIES');
              else if (v < 95) setStatusText('SYNCING ASSETS & TELEMETRY');
              else setStatusText('SYSTEM READY');
            },
          },
          0.15
        )
        .to(
          centerLineRef.current,
          {
            scaleX: 1,
            duration: 1.35,
            ease: 'power2.inOut',
          },
          0.15
        )
        .to([totemRef.current, lettersRef.current, metaRef.current], {
          opacity: 0,
          y: -14,
          duration: 0.35,
          ease: 'power2.in',
        })
        .to(
          centerLineRef.current,
          {
            opacity: 0,
            duration: 0.2,
          },
          '<'
        )
        .to(topCurtainRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'expo.inOut',
        })
        .to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.8,
            ease: 'expo.inOut',
          },
          '<'
        );
    }, overlayRef);

    return () => {
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, []);

  if (done) return null;

  const words = ['ISSAM', 'BOUSSEBATA'];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[120] flex items-center justify-center select-none overflow-hidden"
      aria-label="Loading portfolio"
    >
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#000000] border-b border-white/15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#000000] border-t border-white/15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 h-[1px] bg-white/10">
        <div
          ref={centerLineRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#00FB96] to-white"
        />
      </div>

      <div className="relative z-20 w-full max-w-2xl px-5 flex flex-col items-center gap-6 sm:gap-7">
        <div
          ref={totemRef}
          className="h-11 w-11 sm:h-12 sm:w-12 border border-[#00FB96]/70 bg-black flex items-center justify-center shadow-[0_0_30px_rgba(0,251,150,0.2)]"
        >
          <span className="-rotate-45 font-mono text-xs font-bold tracking-widest text-[#00FB96]">
            IB
          </span>
        </div>

        <div
          ref={lettersRef}
          className="overflow-hidden flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1 font-display text-lg sm:text-3xl font-extrabold tracking-[0.12em] sm:tracking-[0.18em] text-white text-center"
        >
          {words.map((word) => (
            <span key={word} className="inline-flex whitespace-nowrap">
              {word.split('').map((ch, idx) => (
                <span key={`${word}-${idx}`} className="loader-char inline-block">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </div>

        <div
          ref={metaRef}
          className="w-full max-w-md flex items-center justify-between gap-2 font-mono text-[9px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-white/55 pt-3"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FB96] animate-pulse" />
            <span className="truncate">{statusText}</span>
          </span>
          <span className="text-[#00FB96] font-semibold tabular-nums shrink-0">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
      </div>

      <div className="pointer-events-none fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 font-mono text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-white/35">
        ALGIERS · 36.7538° N
      </div>
      <div className="pointer-events-none fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 font-mono text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-white/35">
        PORTFOLIO // 2026
      </div>
    </div>
  );
}
