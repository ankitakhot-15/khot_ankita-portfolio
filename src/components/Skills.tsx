import React, { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Smartphone,
  Globe,
  Server,
  Cloud,
  Wrench,
  Search,
  Layers,
  MapPin,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PortfolioData } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard } from './TiltCard';

interface SkillsProps {
  portfolio: PortfolioData;
}

const getProficiencyLabel = (level: number): string => {
  if (level >= 90) return 'Expert';
  if (level >= 80) return 'Advanced';
  return 'Proficient';
};

const CORE_PILLARS = [
  {
    icon: Smartphone,
    title: 'Flutter & Dart',
    subtitle: 'Android, iOS & Web UI',
    accent: 'text-teal-400',
    box: 'bg-teal-500/10 border-teal-500/25',
  },
  {
    icon: Zap,
    title: 'GetX & Clean Arch',
    subtitle: 'Modular State & Repos',
    accent: 'text-indigo-400',
    box: 'bg-indigo-500/10 border-indigo-500/25',
  },
  {
    icon: ShieldCheck,
    title: 'Firebase & APIs',
    subtitle: 'Firestore, RTDB & FCM',
    accent: 'text-emerald-400',
    box: 'bg-emerald-500/10 border-emerald-500/25',
  },
  {
    icon: MapPin,
    title: 'Maps & Payments',
    subtitle: 'Live GPS & Razorpay',
    accent: 'text-amber-400',
    box: 'bg-amber-500/10 border-amber-500/25',
  },
];

export const Skills: React.FC<SkillsProps> = ({ portfolio }) => {
  const { skills } = portfolio;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [barsVisible, setBarsVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const categories = [
    'All',
    'Mobile',
    'Backend',
    'Cloud & DevOps',
    'Frontend',
    'Tools & Methods',
  ];

  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    Mobile: Smartphone,
    Frontend: Globe,
    Backend: Server,
    'Cloud & DevOps': Cloud,
    'Tools & Methods': Wrench,
  };

  const filteredSkills = skills.filter((skill) => {
    const matchesCat =
      selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesQuery = skill.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section
      id="skills"
      className="section-glow-rule py-16 sm:py-20 relative overflow-x-clip"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/4 w-[440px] h-[440px] bg-indigo-500/6 rounded-full blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL_CAPABILITIES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
            Skills &amp; <span className="text-teal-400">Tech Stack</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Production expertise across Flutter, Dart, GetX, Firebase, Google
            Maps, Razorpay, REST APIs, and scalable mobile architecture.
          </p>
        </ScrollReveal>

        {/* Core Engineering Pillars Strip */}
        <ScrollReveal delay={50} className="mb-10 sm:mb-12">
          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <TiltCard
                  key={pillar.title}
                  maxTilt={6}
                  glareOpacity={0.12}
                  className="stat-card-sheen w-full rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/45 p-4 flex items-center gap-3 shadow-lg transition-all duration-300 group"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${pillar.box}`}
                  >
                    <Icon className={`w-5 h-5 ${pillar.accent}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-heading font-bold text-sm text-white leading-snug break-words">
                      {pillar.title}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                      {pillar.subtitle}
                    </p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Filter Controls Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 sm:mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-teal-500 text-slate-950 font-semibold shadow-md shadow-teal-500/25 scale-[1.02]'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-teal-500/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skill (e.g., GetX, Maps)..."
              className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch"
        >
          {filteredSkills.map((skill, idx) => {
            const Icon = categoryIcons[skill.category] || Code2;
            const levelLabel = getProficiencyLabel(skill.level);
            return (
              <ScrollReveal key={skill.name} delay={(idx % 3) * 50} className="h-full">
                <TiltCard
                  maxTilt={6}
                  glareOpacity={0.12}
                  className="stat-card-sheen w-full h-full flex flex-col justify-between bg-slate-900/85 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/45 rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:bg-slate-900 shadow-lg group"
                >
                  <div className="flex items-start justify-between mb-3.5 gap-3 w-full min-w-0">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-teal-400 group-hover:bg-teal-500 group-hover:border-teal-400 group-hover:text-slate-950 transition-all duration-300 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-semibold text-sm sm:text-[15px] text-white group-hover:text-teal-300 transition-colors leading-snug break-words">
                          {skill.name}
                        </h3>
                        <span className="block text-[11px] text-slate-400 font-mono mt-0.5">
                          {skill.category}
                          {skill.yearsExp ? ` · ${skill.yearsExp} yrs` : ''}
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0 pl-1">
                      <span className="block text-xs sm:text-[13px] font-mono font-bold text-teal-400 tabular-nums leading-tight">
                        {skill.level}%
                      </span>
                      <span className="block text-[10px] font-mono text-slate-400 mt-0.5 whitespace-nowrap">
                        {levelLabel}
                      </span>
                    </div>
                  </div>

                  {/* Animated Progress Bar with Shimmer Sweep */}
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800/90">
                    <div
                      className="skill-bar-fill h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-indigo-500 rounded-full transition-[width] duration-1000 ease-out"
                      style={{
                        width: barsVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${(idx % 6) * 55}ms`,
                      }}
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 bg-slate-900/40 border border-slate-800 rounded-2xl space-y-2">
            <p className="text-slate-400 text-sm">
              No skills found matching &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-xs text-teal-400 hover:underline font-mono cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
