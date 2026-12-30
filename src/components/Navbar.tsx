import React, { useState, useEffect } from 'react';
import { FileText, Menu, X, Code2, Mail, Phone } from 'lucide-react';
import { PortfolioData } from '../types';
import { ThemeMode } from '../utils/theme';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  portfolio: PortfolioData;
  onOpenResumeModal: () => void;
  currentTheme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  portfolio,
  onOpenResumeModal,
  currentTheme,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const sections = [
        'hero',
        'about',
        'skills',
        'projects',
        'experience',
        'education',
        'contact',
      ];
      const scrollPosition = y + 220;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Smooth gradient scroll progress track */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-indigo-500 transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo / Brand */}
          <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 p-0.5 shadow-md shadow-teal-500/20 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-teal-400 group-hover:-rotate-6 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg text-white tracking-tight leading-tight whitespace-nowrap group-hover:text-teal-300 transition-colors">
                {portfolio.profile.name}
              </span>
              <span className="text-[11px] text-teal-400 font-mono flex items-center gap-1 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                {portfolio.profile.title}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-full border border-slate-800/80 shadow-inner backdrop-blur-md"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Tools */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <ThemeSwitcher
              currentTheme={currentTheme}
              onToggleTheme={onToggleTheme}
            />
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="btn-3d-primary flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-teal-500 to-indigo-600 text-white shadow-md shadow-teal-500/20 hover:shadow-teal-500/35 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <ThemeSwitcher
              currentTheme={currentTheme}
              onToggleTheme={onToggleTheme}
            />
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-teal-500 text-slate-950 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 mt-3 space-y-3 shadow-2xl fade-in-panel">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-800">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-300 hover:text-teal-300 hover:bg-slate-800 border border-slate-800/60"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-1">
            <a
              href={`mailto:${portfolio.profile.socials.email}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs bg-slate-900 border border-slate-800 text-slate-300"
            >
              <Mail className="w-4 h-4 text-teal-400" />
              <span>{portfolio.profile.socials.email}</span>
            </a>
            <a
              href="tel:+919096863092"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs bg-slate-900 border border-slate-800 text-slate-300"
            >
              <Phone className="w-4 h-4 text-indigo-400" />
              <span>{portfolio.profile.socials.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
