import React from 'react';
import { ArrowUp, Code2, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { PortfolioData } from '../types';

interface FooterProps {
  portfolio: PortfolioData;
}

export const Footer: React.FC<FooterProps> = ({ portfolio }) => {
  const { profile } = portfolio;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="section-glow-rule bg-slate-950 pt-14 pb-8 relative z-10 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Executive Collaboration CTA Banner */}
        <div className="stat-card-sheen mb-12 p-6 sm:p-8 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-slate-800/90 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-400 font-semibold">
              Let&apos;s Collaborate
            </p>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
              Need a reliable Flutter developer for your next app?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Android, iOS, and Flutter Web engineering with GetX, Firebase,
              Google Maps, Razorpay, and Play Store delivery.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${profile.socials.email}`}
              className="btn-3d-primary px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-teal-500/20 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>Email Ankita</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-700/90 text-slate-200 hover:border-teal-500/40 hover:text-teal-300 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4 text-teal-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80 items-start">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-base text-white">
                {profile.name}
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Flutter Developer ({profile.stats.experienceYears} Years Experience) •
              Cross-Platform Mobile Apps, Flutter Web, Firebase, Google Maps,
              Razorpay &amp; REST API Integration.
            </p>
          </div>

          {/* Nav Links Col */}
          <div className="md:col-span-4 space-y-2">
            <p className="font-mono text-teal-400 font-semibold uppercase text-[11px]">
              QUICK NAVIGATION
            </p>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <a href="#about" className="hover:text-teal-300 transition-colors">
                About Me
              </a>
              <a href="#skills" className="hover:text-teal-300 transition-colors">
                Tech Stack
              </a>
              <a href="#projects" className="hover:text-teal-300 transition-colors">
                Projects
              </a>
              <a
                href="#experience"
                className="hover:text-teal-300 transition-colors"
              >
                Experience
              </a>
              <a href="#education" className="hover:text-teal-300 transition-colors">
                Education
              </a>
              <a href="#contact" className="hover:text-teal-300 transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Back to top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-teal-300 hover:border-teal-500/40 transition-all flex items-center gap-2 text-xs font-mono cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-teal-400" />
            </button>

            <div className="flex items-center gap-2.5 text-slate-400">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:text-teal-300 hover:border-teal-500/40 transition-colors"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.socials.email}`}
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:text-teal-300 hover:border-teal-500/40 transition-colors"
                title="Email Ankita"
                aria-label="Email Ankita"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+919096863092"
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:text-indigo-300 hover:border-indigo-500/40 transition-colors"
                title="Call Ankita"
                aria-label="Call Ankita"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1 font-mono">
            Designed &amp; Engineered with{' '}
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> for
            Web &amp; Mobile
          </p>
        </div>
      </div>
    </footer>
  );
};
