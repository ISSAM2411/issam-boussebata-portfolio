import { ArrowRight, ArrowUpRight, Check, Github, Linkedin, Mail } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import { useDirectionalReveal } from '../hooks/useDirectionalReveal';
import type { Lang } from './Navbar';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const [quickEmail, setQuickEmail] = useState('');
  const [quickSent, setQuickSent] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  useDirectionalReveal(footerRef);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    const subject = encodeURIComponent(`Portfolio Contact — ${name || 'Nouveau message'}`);
    const body = encodeURIComponent(`${message}\n\nDe : ${name} (${email})`);
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;
    setQuickSent(true);
    setQuickEmail('');
    setTimeout(() => setQuickSent(false), 4000);
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="scroll-mt-20 relative bg-[#000000] text-white pt-16 sm:pt-24 pb-10 sm:pb-12 px-4 sm:px-10 border-t border-white/12 overflow-hidden"
    >
      {/* Subtle architectural noise */}
      <div className="film-grain absolute inset-0" />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* ==================== TOP BAND: RONNSQUARE ARCHITECTURE IN SITE PALETTE (#000 + #00FB96 + #FFF) ==================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div data-reveal="left">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#00FB96]">
              06 // {lang === 'fr' ? 'CONTACT & DISPONIBILITÉ' : 'CONTACT & AVAILABILITY'}
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.02] text-white">
              {lang === 'fr' ? 'BASÉ À ALGER, IMPACT INTERNATIONAL' : 'BASED IN ALGIERS, BUILDING GLOBALLY'}
            </h2>
          </div>
          <span data-reveal="right" className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/50">
            CTO @ GLOBAL TRADE SUPPORT • ALGIERS &amp; GLOBAL
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Dark Vector Coverage Map aligned with site colors (#0D0D12 + #00FB96 + #FFFFFF) */}
          <div data-reveal="left" className="lg:col-span-7 border border-white/12 bg-[#0A0A0E] p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between min-h-[310px]">
            <svg
              viewBox="0 0 800 360"
              className="w-full h-full min-h-[220px]"
              aria-label="Algiers to Barcelona & Europe coverage map"
            >
              <defs>
                <pattern id="gridMapDark" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="360" fill="url(#gridMapDark)" />

              {/* Stylized Western Europe + Iberia + France + Mediterranean */}
              <path
                d="M180,175 L210,120 L255,108 L295,88 L355,60 L415,52 L465,78 L495,125 L458,158 L412,162 L392,192 L352,175 L312,188 L268,185 L220,205 L182,195 Z"
                fill="#1A1A22"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
              />
              {/* Italy */}
              <path
                d="M465,152 L505,155 L540,192 L518,215 L482,186 Z"
                fill="#14141B"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
              {/* North Africa / Algeria */}
              <path
                d="M145,248 L225,234 L315,228 L420,225 L495,238 L560,260 L545,335 L165,335 Z"
                fill="#00FB96"
                fillOpacity="0.16"
                stroke="#00FB96"
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
              {/* Eastern Silhouette */}
              <path
                d="M590,145 L680,140 L735,175 L700,225 L615,215 Z"
                fill="#14141A"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />

              {/* Connection Arc: Algiers <-> Barcelona <-> Paris */}
              <path
                d="M362,244 Q330,195 316,164 T352,96"
                fill="none"
                stroke="#00FB96"
                strokeWidth="2"
                strokeDasharray="5 5"
              />

              {/* Pin: Algiers */}
              <circle cx="362" cy="244" r="14" fill="#00FB96" fillOpacity="0.22" />
              <circle cx="362" cy="244" r="5" fill="#00FB96" />
              <text x="378" y="248" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="monospace">
                • ALGER (ESI / GTS)
              </text>

              {/* Pin: Barcelona */}
              <circle cx="316" cy="164" r="4.5" fill="#D4B3FF" />
              <text x="195" y="160" fill="#D4B3FF" fontSize="11" fontWeight="700" fontFamily="monospace">
                • BARCELONE (ABM)
              </text>

              {/* Pin: Paris */}
              <circle cx="352" cy="96" r="4.5" fill="#FFFFFF" />
              <text x="366" y="100" fill="#FFFFFF" fillOpacity="0.85" fontSize="11" fontWeight="700" fontFamily="monospace">
                • PARIS / EUROPE
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-white/55">
              <span>PRODUCTION HUBS : ALGER · BARCELONE · PARIS · REMOTE</span>
              <span className="text-[#00FB96]">UTC+1</span>
            </div>
          </div>

          {/* Right: Direct Contact Form + Base Info in exact dark #0A0A0E + #00FB96 palette */}
          <div data-reveal="right" className="lg:col-span-5 border border-white/12 bg-[#0A0A0E] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-[#00FB96]">
                  {lang === 'fr' ? 'DIPLÔMES & ÉCOLE' : 'DEGREES & BASE'}
                </div>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  {lang === 'fr' ? "Ingénieur d'État & Master CS" : 'State Engineer & MSc CS'}
                  <br />
                  ESI Alger — Oued Smar
                </p>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-[#00FB96]">
                  {lang === 'fr' ? 'POSTE ACTUEL' : 'CURRENT ROLE'}
                </div>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  CTO — Global Trade Support
                  <br />
                  Algérie · Europe · Remote
                </p>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-white">
                {lang === 'fr' ? 'DÉMARRER UN PROJET / CONTACT' : 'CONTACT US / START A PROJECT'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'fr' ? 'Votre nom' : 'Your Name'}
                  className="bg-black/60 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FB96]"
                />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'fr' ? 'Votre email' : 'Your Email'}
                  className="bg-black/60 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FB96]"
                />
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'fr'
                    ? 'Décrivez votre projet, poste ou collaboration...'
                    : 'Tell me about your project, role, or collaboration...'
                }
                className="bg-black/60 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FB96] resize-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#00FB96] text-black px-5 py-3 font-mono text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-white transition-colors cursor-pointer"
                >
                  {sent ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  <span>
                    {sent
                      ? lang === 'fr'
                        ? 'OUVERT DANS VOTRE CLIENT MAIL'
                        : 'OPENED IN MAIL CLIENT'
                      : lang === 'fr'
                      ? 'ENVOYER LE MESSAGE'
                      : 'SEND MESSAGE'}
                  </span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/65 hover:text-[#00FB96] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* ==================== MIDDLE 5-COLUMN GRID (ronnsquare.fr structure, unified dark + mint palette) ==================== */}
        <div className="mt-14 sm:mt-16 pt-12 sm:pt-14 border-t border-white/12 grid grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="font-display text-2xl font-extrabold uppercase tracking-tight leading-none text-white">
              ISSAM
              <br />
              BOUSSEBATA
            </div>
            <p className="mt-3 font-mono text-[11px] tracking-[0.12em] uppercase text-white/55">
              {lang === 'fr' ? 'Ingénierie & Craft Digital' : 'Engineering & Digital Craft'}
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#00FB96] hover:text-white transition-colors"
            >
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div>
            <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#00FB96] mb-4">
              EXPERTISES
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>React / Next.js / TypeScript</li>
              <li>Laravel 13 &amp; APIs Sanctum</li>
              <li>Three.js WebGL &amp; GSAP</li>
              <li>WebSockets &amp; Temps Réel</li>
              <li>Electron Desktop &amp; COM</li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#00FB96] mb-4">
              {lang === 'fr' ? 'RÉALISATIONS PHARES' : 'FLAGSHIP WORK'}
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/work/ciem-2026" className="hover:text-[#00FB96] transition-colors">
                  CIEM 2026
                </Link>
              </li>
              <li>
                <Link to="/work/benji-ecommerce" className="hover:text-[#00FB96] transition-colors">
                  BENJI
                </Link>
              </li>
              <li>
                <Link to="/work/vesseltrack-live" className="hover:text-[#00FB96] transition-colors">
                  VesselTrack Live
                </Link>
              </li>
              <li>
                <Link to="/work/abm-barcelona-2026" className="hover:text-[#00FB96] transition-colors">
                  ABM Barcelona 2026
                </Link>
              </li>
              <li>
                <Link to="/work/adf-2026" className="hover:text-[#00FB96] transition-colors">
                  Algiers Design Forum
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#00FB96] mb-4">
              {lang === 'fr' ? 'OUTILS & LABS' : 'TOOLS & LABS'}
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/work/gts-mailing-desktop" className="hover:text-[#00FB96] transition-colors">
                  GTS Mailing Desktop
                </Link>
              </li>
              <li>
                <Link to="/work/sonatrach-ep" className="hover:text-[#00FB96] transition-colors">
                  Sonatrach EP
                </Link>
              </li>
              <li>
                <Link to="/work/ken-editor" className="hover:text-[#00FB96] transition-colors">
                  Ken Editor
                </Link>
              </li>
              <li>
                <Link to="/work/esi-doc" className="hover:text-[#00FB96] transition-colors">
                  ESI Doc
                </Link>
              </li>
              <li>
                <Link to="/work/easy-quest" className="hover:text-[#00FB96] transition-colors">
                  Easy Quest
                </Link>
              </li>
              <li>
                <Link to="/work/cse-club-website" className="hover:text-[#00FB96] transition-colors">
                  CSE.CLUB
                </Link>
              </li>
              <li>
                <Link to="/work/caa-2024" className="hover:text-[#00FB96] transition-colors">
                  CAA 2024
                </Link>
              </li>
              <li>
                <Link to="/work/open-source-day-2023" className="hover:text-[#00FB96] transition-colors">
                  Open Source Day 2023
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-[#00FB96] mb-4">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a href="#hero" className="hover:text-[#00FB96] transition-colors">
                  {lang === 'fr' ? 'Accueil' : 'Home'}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#00FB96] transition-colors">
                  {lang === 'fr' ? 'À propos & ESI' : 'About & ESI'}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#00FB96] transition-colors">
                  {lang === 'fr' ? 'Mes projets' : 'Projects'}
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#00FB96] transition-colors">
                  {lang === 'fr' ? 'Événements' : 'Events'}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#00FB96] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ==================== BOTTOM BAR ==================== */}
        <div className="mt-14 pt-8 border-t border-white/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="font-mono text-[11px] text-white/50">
            © 2026 Boussebata Issam. {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
          </p>

          <form onSubmit={handleQuickSubmit} className="w-full md:w-80">
            <div className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-white/80">
              {lang === 'fr' ? 'RESTONS EN CONTACT' : 'QUICK STAY IN TOUCH'}
            </div>
            <div className="mt-1 flex items-center border-b border-white/30 focus-within:border-[#00FB96] pb-1 transition-colors">
              <input
                id="quick-email"
                name="quickEmail"
                type="email"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                placeholder={quickSent ? (lang === 'fr' ? 'Merci ! À très vite.' : 'Thank you!') : 'Email'}
                className="w-full bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none"
              />
              <button type="submit" aria-label="Submit email" className="text-white hover:text-[#00FB96] cursor-pointer">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.16em] uppercase">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#00FB96] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LINKEDIN</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#00FB96] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
