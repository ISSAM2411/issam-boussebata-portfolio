import { ArrowUpRight, Briefcase, Github, GraduationCap, Linkedin, Mail, Trophy } from 'lucide-react';
import { useRef, useState } from 'react';
import { PROFILE, SKILLS_GROUPS, TIMELINE } from '../data/portfolioData';
import { useDirectionalReveal } from '../hooks/useDirectionalReveal';
import type { Lang } from './Navbar';

interface AboutExperienceProps {
  lang: Lang;
}

type TabKey = 'work' | 'education' | 'activities';

export function AboutExperience({ lang }: AboutExperienceProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('work');
  const sectionRef = useRef<HTMLDivElement>(null);
  useDirectionalReveal(sectionRef);

  const tabs: { key: TabKey; labelFr: string; labelEn: string; Icon: typeof Briefcase }[] = [
    { key: 'work', labelFr: 'Expérience Pro', labelEn: 'Work Experience', Icon: Briefcase },
    { key: 'education', labelFr: 'Formation ESI', labelEn: 'Education', Icon: GraduationCap },
    { key: 'activities', labelFr: 'Leadership & Clubs', labelEn: 'Activities & CSE', Icon: Trophy },
  ];

  const items = TIMELINE[activeTab];

  return (
    <div ref={sectionRef} className="bg-[#0A0A0C] text-white border-t border-white/10 overflow-x-hidden">
      {/* ==================== ABOUT SECTION ==================== */}
      <section id="about" className="scroll-mt-24 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 border-b border-white/10 pb-6 sm:pb-8">
          <div data-reveal="left">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#00FB96]">
              01 // {lang === 'fr' ? 'PROFIL & VISION' : 'ABOUT & PROFILE'}
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[1.02]">
              {lang === 'fr' ? 'CONCEVOIR DES SYSTÈMES QUI MARQUENT' : 'ENGINEERING SYSTEMS BUILT TO SCALE'}
            </h2>
          </div>
          <p data-reveal="right" className="font-mono text-xs tracking-[0.16em] uppercase text-white/50">
            {lang === 'fr'
              ? 'CTO @ GLOBAL TRADE SUPPORT • INGÉNIEUR & MASTER ESI'
              : 'CTO @ GLOBAL TRADE SUPPORT • STATE ENGINEER & MSc CS'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Card */}
          <div data-reveal="left" className="lg:col-span-5">
            <div className="relative border border-white/15 bg-[#121216] p-3">
              <div className="aspect-[4/5] overflow-hidden bg-black">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.fullName}
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] tracking-[0.14em] uppercase text-white/70">
                <span>BOUSSEBATA ISSAM</span>
                <span className="text-[#00FB96]">BAC 18.41 · ESI</span>
              </div>
            </div>
          </div>

          {/* Bio + Metrics + Links */}
          <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-7">
            <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-[#FCEEE0]">
              {lang === 'fr' ? PROFILE.bio1Fr : PROFILE.bio1En}
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-white/75">
              {lang === 'fr' ? PROFILE.bio2Fr : PROFILE.bio2En}
            </p>

            {/* Quick KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/10 py-6">
              {[
                { val: '14+', fr: 'Projets Livrés', en: 'Projects Built' },
                { val: 'CTO', fr: 'Global Trade Support', en: 'Global Trade Support' },
                { val: '25k+', fr: 'Flux Temps Réel', en: 'Real-Time Entities' },
                { val: lang === 'fr' ? '2 Diplômes' : '2 Degrees', fr: "Ingénieur d'État & Master", en: 'State Eng. & MSc CS' },
              ].map((stat) => (
                <div key={stat.val}>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#00FB96]">{stat.val}</div>
                  <div className="mt-1 font-mono text-[10px] tracking-[0.15em] uppercase text-white/55">
                    {lang === 'fr' ? stat.fr : stat.en}
                  </div>
                </div>
              ))}
            </div>

            {/* Social / Direct Links */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 bg-[#00FB96] text-black px-4 sm:px-5 py-3 font-mono text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#D4B3FF] transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/25 px-4 py-3 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-white hover:border-[#00FB96] hover:text-[#00FB96] transition-colors"
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>GITHUB / ISSAM2411</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/25 px-4 py-3 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase text-white hover:border-[#D4B3FF] hover:text-[#D4B3FF] transition-colors"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCE TIMELINE & SKILLS ==================== */}
      <section id="experience" className="scroll-mt-24 max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 sm:pt-12 border-t border-white/10">
          {/* Left: 3-Tab Experience Timeline */}
          <div data-reveal="left" className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#D4B3FF]">
              02 // {lang === 'fr' ? 'PARCOURS & LEADERSHIP' : 'EXPERIENCE & EDUCATION'}
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight">
              {lang === 'fr' ? 'TRAJECTOIRE' : 'TIMELINE'}
            </h3>

            {/* Tabs */}
            <div className="mt-7 flex flex-wrap gap-2">
              {tabs.map(({ key, labelFr, labelEn, Icon }) => {
                const active = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D4B3FF] text-[#18140C] border-[#D4B3FF] font-semibold'
                        : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{lang === 'fr' ? labelFr : labelEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Timeline items */}
            <div className="mt-8 border-l border-white/15 pl-6 flex flex-col gap-7">
              {items.map((item, idx) => (
                <div key={idx} className="relative group">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 bg-[#0A0A0C] border border-[#00FB96] group-hover:bg-[#00FB96] transition-colors" />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#00FB96]">
                      {lang === 'fr' ? item.period : item.periodEn || item.period}
                    </span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#D4B3FF] hover:text-[#00FB96] transition-colors"
                      >
                        <span>{item.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <h4 className="mt-1 font-display text-lg font-bold text-white">
                    {lang === 'fr' ? item.title : item.titleEn}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">
                    {lang === 'fr' ? item.desc : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 22+ Tech Stack Matrix */}
          <div id="skills" data-reveal="right" className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#00FB96]">
              03 // {lang === 'fr' ? 'COMPÉTENCES & OUTILS' : 'TECHNICAL ARSENAL'}
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight">
              {lang === 'fr' ? 'STACK TECHNIQUE' : 'TECH STACK'}
            </h3>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SKILLS_GROUPS.map((grp) => (
                <div
                  key={grp.group}
                  className="border border-white/12 bg-[#111115] p-5 hover:border-white/30 transition-colors"
                >
                  <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#D4B3FF] mb-4">
                    {grp.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {grp.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono border border-white/12 bg-black/50 text-white/85 hover:border-[#00FB96] hover:text-[#00FB96] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
