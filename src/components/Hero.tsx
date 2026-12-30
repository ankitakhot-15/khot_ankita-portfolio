import React, { useEffect, useState } from 'react';
import {
  Linkedin,
  Mail,
  Phone,
  MapPin,
  FileText,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Smartphone,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { PortfolioData } from '../types';
import { ThemeMode } from '../utils/theme';
import { TiltCard } from './TiltCard';
import { ScrollReveal } from './ScrollReveal';
import { HeroAnimatedReel } from './HeroAnimatedReel';

const ROLE_PHRASES = [
  'Android, iOS & Flutter Web',
  'GetX & Clean Architecture',
  'Firebase, Maps & Razorpay APIs',
  'Production Play Store Apps',
];

const HERO_PILLARS = [
  '2 Live Google Play Apps',
  'GetX & Clean Architecture',
  'Maps, FCM & Razorpay',
];

interface HeroProps {
  portfolio: PortfolioData;
  currentTheme: ThemeMode;
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  portfolio,
  onOpenResumeModal,
}) => {
  const { profile } = portfolio;
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedLength, setTypedLength] = useState(ROLE_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const currentPhrase = ROLE_PHRASES[phraseIdx];
    const speed = isDeleting ? 26 : 52;
    let timeoutId: number;

    if (!isDeleting && typedLength === currentPhrase.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && typedLength === 0) {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % ROLE_PHRASES.length);
      return;
    } else {
      timeoutId = window.setTimeout(() => {
        setTypedLength((prev) => prev + (isDeleting ? -1 : 1));
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [phraseIdx, typedLength, isDeleting]);

  const displayedRole = ROLE_PHRASES[phraseIdx].slice(0, typedLength);
  const nameParts = profile.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  const metrics = [
    {
      index: '01',
      icon: Briefcase,
      value: `${profile.stats.experienceYears} Years`,
      label: 'Industry & Freelance',
      accent: 'text-teal-400',
      box: 'bg-teal-500/10 border-teal-500/25',
      hover: 'hover:border-teal-500/45',
    },
    {
      index: '02',
      icon: Smartphone,
      value: `${portfolio.projects.length} Projects`,
      label: 'Mobile & Web Apps',
      accent: 'text-indigo-400',
      box: 'bg-indigo-500/10 border-indigo-500/25',
      hover: 'hover:border-indigo-500/45',
    },
    {
      index: '03',
      icon: GraduationCap,
      value: 'MCA · 2025',
      label: 'DY Patil Univ, Kolhapur',
      accent: 'text-emerald-400',
      box: 'bg-emerald-500/10 border-emerald-500/25',
      hover: 'hover:border-emerald-500/45',
    },
    {
      index: '04',
      icon: Layers,
      value: 'Maps & Pay',
      label: 'GetX, Firebase, Razorpay',
      accent: 'text-amber-400',
      box: 'bg-amber-500/10 border-amber-500/25',
      hover: 'hover:border-amber-500/45',
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 overflow-x-clip"
    >
      {/* Layered studio lighting blooms (calm, rich, executive depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[620px] h-[520px] bg-teal-500/14 rounded-full blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-16 w-[560px] h-[500px] bg-indigo-500/12 rounded-full blur-[145px]"
      />
      {/* Refined architectural dot-matrix surface */}
      <div
        aria-hidden="true"
        className="dot-matrix-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_26%,#000_48%,transparent_100%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Balanced Executive Split Layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Rich Editorial Copy, Proof Points & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Crisp Eyebrow */}
            <div className="animate-cover-meta inline-flex items-center gap-2.5 text-xs font-mono text-slate-400">
              <span className="hidden sm:inline-block w-8 h-[1.5px] bg-gradient-to-r from-teal-400 to-indigo-400 rounded-full" />
              <span className="uppercase tracking-[0.2em] text-teal-400 font-semibold">
                {profile.title}
              </span>
              <span className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                Kolhapur, India
              </span>
            </div>

            {/* Executive Display Headline */}
            <div className="animate-cover-wordmark space-y-3">
              <h1 className="font-heading text-4xl min-[400px]:text-5xl sm:text-6xl lg:text-[4.75rem] font-extrabold tracking-[-0.03em] leading-[1.04] text-white break-words">
                {firstName}{' '}
                <span className="animate-shimmer-text text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-indigo-400">
                  {lastName}
                </span>
              </h1>

              {/* Smooth Typing Specialty Subtitle */}
              <p className="text-base sm:text-xl lg:text-2xl font-medium text-slate-200 font-heading min-h-[1.6em] flex flex-wrap items-center justify-center lg:justify-start">
                <span className="text-slate-400 mr-2 font-normal">Building</span>
                <span className="text-teal-300 font-semibold">{displayedRole}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2.5px] h-[1.05em] bg-teal-400 ml-1 rounded-full animate-pulse"
                />
              </p>
            </div>

            {/* Concise Bio */}
            <p className="animate-cover-meta text-slate-300/90 text-[15px] sm:text-base max-w-xl leading-relaxed mx-auto lg:mx-0">
              {profile.bio}
            </p>

            {/* Compact Executive Capability Strip */}
            <div className="animate-cover-meta flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5">
              {HERO_PILLARS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/75 border border-slate-800/90 text-xs font-medium text-slate-200 backdrop-blur-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* Primary Actions */}
            <div className="animate-cover-meta flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#projects"
                className="btn-3d-primary group px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-teal-500/25 hover:shadow-teal-500/45 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="px-6 py-3 rounded-xl bg-slate-900/90 border border-slate-700/90 text-slate-100 hover:border-teal-500/50 hover:text-teal-300 hover:-translate-y-0.5 font-semibold text-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer backdrop-blur-md shadow-sm"
              >
                <FileText className="w-4 h-4 text-teal-400" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Direct Contact Links */}
            <div className="animate-cover-meta pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-mono text-slate-400 border-t border-slate-800/75 max-w-xl mx-auto lg:mx-0">
              <a
                href={`mailto:${profile.socials.email}`}
                className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <span>{profile.socials.email}</span>
              </a>
              <a
                href="tel:+919096863092"
                className="inline-flex items-center gap-1.5 hover:text-indigo-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>{profile.socials.phone}</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-teal-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean, Uninterrupted Studio Portrait Frame */}
          <div className="animate-cover-subject lg:col-span-5 flex justify-center lg:justify-end">
            <HeroAnimatedReel
              name={profile.name}
              title={profile.title}
              experienceYears={profile.stats.experienceYears}
            />
          </div>
        </div>

        {/* Elevated 4-Column Executive Metrics Bar */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <ScrollReveal key={metric.index} delay={idx * 60}>
                <TiltCard
                  maxTilt={6}
                  glareOpacity={0.1}
                  className={`stat-card-sheen h-full bg-slate-900/80 backdrop-blur-md border border-slate-800/85 ${metric.hover} rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-lg group`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${metric.box}`}
                    >
                      <Icon className={`w-5 h-5 ${metric.accent}`} />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-slate-500">
                      {metric.index}
                    </span>
                  </div>
                  <p className="font-heading text-xl sm:text-2xl font-bold text-white tabular-nums leading-tight">
                    {metric.value}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 truncate">
                    {metric.label}
                  </p>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
