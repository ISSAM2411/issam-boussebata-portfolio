import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AboutExperience } from './components/AboutExperience';
import { CustomCursor } from './components/CustomCursor';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type Lang } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { PROJECTS } from './data/portfolioData';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

gsap.registerPlugin(ScrollTrigger);

function PortfolioShell() {
  const [lang, setLang] = useState<Lang>('en');
  const [ready, setReady] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const currentProject = location.pathname.startsWith('/work/')
    ? PROJECTS.find((p) => `/work/${p.slug}` === location.pathname)
    : undefined;

  const projectCounter = currentProject
    ? `${currentProject.index} / ${String(PROJECTS.length).padStart(2, '0')}`
    : undefined;

  return (
    <>
      <Preloader onComplete={() => setReady(true)} />
      <CustomCursor />
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'fr' ? 'en' : 'fr'))}
        projectCounter={projectCounter}
        accentColor={currentProject?.accentColor}
      />

      <Routes>
        <Route
          path="/"
          element={
            <main className="overflow-x-clip">
              <Hero lang={lang} ready={ready} />
              <AboutExperience lang={lang} />
              <ProjectsSection lang={lang} />
              <EventsSection lang={lang} />
            </main>
          }
        />
        <Route path="/work/clubkit-ecommerce" element={<Navigate to="/work/benji-ecommerce" replace />} />
        <Route path="/work/:slug" element={<ProjectDetailPage lang={lang} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer lang={lang} />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <PortfolioShell />
    </BrowserRouter>
  );
}

export default App;
