import { ArrowLeft, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export type Lang = 'fr' | 'en';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  projectCounter?: string;
  accentColor?: string;
}

export function Navbar({ lang, onToggleLang, projectCounter }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isWorkPage = location.pathname.startsWith('/work/');

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isWorkPage) {
    return (
      <header className="fixed top-0 inset-x-0 z-50 h-[70px] sm:h-[76px] px-4 sm:px-6 md:px-10 flex items-center justify-between bg-[#1e1e24]/85 backdrop-blur-md border-b border-white/10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase text-white/80 hover:text-[#00FB96] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span className="sm:hidden">{lang === 'fr' ? 'RETOUR' : 'BACK'}</span>
          <span className="hidden sm:inline">{lang === 'fr' ? 'RETOUR AUX PROJETS' : 'BACK TO WORK'}</span>
        </Link>

        {projectCounter && (
          <span className="hidden sm:inline-block font-mono text-xs tracking-[0.24em] text-white/50">
            {projectCounter}
          </span>
        )}

        <div className="flex items-center gap-4">
          <button
            onClick={onToggleLang}
            className="font-mono text-[11px] tracking-[0.16em] uppercase px-2.5 py-1 border border-white/20 text-white/80 hover:border-[#00FB96] hover:text-[#00FB96] transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            CONTACT
          </button>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 h-[77px] px-4 md:px-8 flex items-center justify-between mix-blend-difference text-white">
        {/* Left geometric brand mark (hobro.digital style) */}
        <button
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2.5 font-display font-extrabold tracking-tight text-xl cursor-pointer group"
          aria-label="Home"
        >
          <span className="tracking-[-0.06em]">IB</span>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/70 text-[9px] font-mono group-hover:border-[#00FB96] group-hover:text-[#00FB96] transition-colors">
            ©
          </span>
        </button>

        {/* Right multi-column desktop nav grid (exact hobro.digital layout) */}
        <nav className="hidden md:flex items-start gap-12 lg:gap-20 text-[13px] font-medium leading-tight">
          <div className="flex flex-col gap-1">
            <button
              onClick={() => scrollToSection('projects')}
              className="text-left hover:text-[#00FB96] transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'Réalisations' : 'Projects'}
            </button>
            <button
              onClick={() => scrollToSection('events')}
              className="text-left text-white/75 hover:text-[#00FB96] transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'Événements' : 'Events'}
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <button
              onClick={() => scrollToSection('about')}
              className="text-left hover:text-[#00FB96] transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'À propos' : 'About'}
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-left text-white/75 hover:text-[#00FB96] transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'Parcours & Stack' : 'Experience'}
            </button>
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#00FB96] transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              onClick={onToggleLang}
              className="font-mono text-[11px] tracking-[0.15em] px-2 py-0.5 border border-white/35 hover:border-[#00FB96] hover:text-[#00FB96] transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onToggleLang}
            className="font-mono text-[11px] px-2 py-0.5 border border-white/35 cursor-pointer"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col justify-center px-8 gap-6 md:hidden">
          {[
            { id: 'projects', fr: 'Réalisations', en: 'Projects' },
            { id: 'events', fr: 'Événements', en: 'Events' },
            { id: 'about', fr: 'À propos', en: 'About' },
            { id: 'experience', fr: 'Parcours & Stack', en: 'Experience' },
            { id: 'contact', fr: 'Contact', en: 'Contact' },
          ].map((item, idx) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="flex items-baseline gap-4 text-left font-display text-3xl uppercase tracking-tight text-white hover:text-[#00FB96]"
            >
              <span className="font-mono text-xs text-white/40">0{idx + 1}</span>
              <span>{lang === 'fr' ? item.fr : item.en}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
