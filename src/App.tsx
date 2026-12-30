import { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/initialData';
import { PortfolioData } from './types';
import { ThemeMode } from './utils/theme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { EducationCertifications } from './components/EducationCertifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { CursorSpotlight } from './components/CursorSpotlight';
import { TechMarquee } from './components/TechMarquee';

export default function App() {
  const [portfolio] = useState<PortfolioData>(initialPortfolioData);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const [currentTheme, setCurrentTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('ankita_portfolio_theme_mode');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const handleToggleTheme = () => {
    const nextTheme: ThemeMode = currentTheme === 'dark' ? 'light' : 'dark';
    setCurrentTheme(nextTheme);
    localStorage.setItem('ankita_portfolio_theme_mode', nextTheme);
  };

  useEffect(() => {
    if (currentTheme === 'light') {
      document.documentElement.classList.add('theme-light');
      document.documentElement.classList.remove('theme-dark');
    } else {
      document.documentElement.classList.add('theme-dark');
      document.documentElement.classList.remove('theme-light');
    }
  }, [currentTheme]);

  return (
    <div
      className={`min-h-screen font-sans selection:bg-teal-500 selection:text-slate-950 antialiased theme-${currentTheme} ${
        currentTheme === 'dark'
          ? 'bg-slate-950 text-slate-100'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Interactive Ambient Cursor Spotlight */}
      <CursorSpotlight theme={currentTheme} />

      {/* Top Fixed Navigation */}
      <Navbar
        portfolio={portfolio}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        currentTheme={currentTheme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Sections */}
      <main className="relative z-10 space-y-0">
        <Hero
          portfolio={portfolio}
          currentTheme={currentTheme}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />
        <TechMarquee />
        <About portfolio={portfolio} />
        <Skills portfolio={portfolio} />
        <Projects portfolio={portfolio} />
        <ExperienceTimeline portfolio={portfolio} />
        <EducationCertifications portfolio={portfolio} />
        <Contact portfolio={portfolio} />
      </main>

      {/* Footer */}
      <Footer portfolio={portfolio} />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        portfolio={portfolio}
      />
    </div>
  );
}
