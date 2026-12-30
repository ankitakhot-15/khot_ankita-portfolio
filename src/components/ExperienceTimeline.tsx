import React from 'react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
  Rocket,
  Smartphone,
  Award,
} from 'lucide-react';
import { PortfolioData } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard } from './TiltCard';

interface ExperienceTimelineProps {
  portfolio: PortfolioData;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  portfolio,
}) => {
  const { experiences, profile } = portfolio;

  const careerStats = [
    {
      icon: Award,
      label: 'Total Experience',
      value: `${profile.stats.experienceYears} Years`,
      accent: 'text-teal-400',
      ring: 'bg-teal-500/10 border-teal-500/25',
    },
    {
      icon: Building2,
      label: 'Industry Tenure',
      value: '1.5 Yrs · Ascensify',
      accent: 'text-indigo-400',
      ring: 'bg-indigo-500/10 border-indigo-500/25',
    },
    {
      icon: Smartphone,
      label: 'Live Store Releases',
      value: '2 Google Play Apps',
      accent: 'text-emerald-400',
      ring: 'bg-emerald-500/10 border-emerald-500/25',
    },
  ];

  return (
    <section
      id="experience"
      className="section-glow-rule py-20 relative overflow-x-clip"
    >
      {/* Subtle virtual ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/4 w-[420px] h-[420px] bg-teal-500/6 rounded-full blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/4 w-[380px] h-[380px] bg-indigo-500/6 rounded-full blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER_TIMELINE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
            Work <span className="text-teal-400">Experience</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Proven track record of shipping production Android, iOS, and Flutter
            Web applications across industry roles and freelance client engagements.
          </p>
        </ScrollReveal>

        {/* Executive Career Snapshot Row */}
        <ScrollReveal delay={60} className="max-w-4xl mx-auto mb-14">
          <div className="grid sm:grid-cols-3 gap-4">
            {careerStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <TiltCard
                  key={stat.label}
                  maxTilt={7}
                  glareOpacity={0.1}
                  className="stat-card-sheen rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/40 p-4 flex items-center gap-3.5 shadow-lg transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${stat.ring}`}
                  >
                    <Icon className={`w-5 h-5 ${stat.accent}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider truncate">
                      {stat.label}
                    </p>
                    <p className="font-heading font-bold text-sm sm:text-[15px] text-white truncate mt-0.5">
                      {stat.value}
                    </p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Spine + Animated Energy Beam */}
          <div className="absolute left-3.5 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/70 via-indigo-500/60 to-slate-800/40 -translate-x-1/2 overflow-hidden">
            <div aria-hidden="true" className="timeline-spine-beam" />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Luminous Timeline Node */}
                  <div className="absolute left-3.5 sm:left-1/2 -translate-x-1/2 top-5 z-10 flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-teal-400/15 animate-ping"
                      style={{ animationDuration: '3.2s' }}
                    />
                    <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-950 border-2 border-teal-400 flex items-center justify-center shadow-lg shadow-teal-500/30">
                      <Rocket className="w-3.5 h-3.5 text-teal-400" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <ScrollReveal
                    direction={isEven ? 'right' : 'left'}
                    delay={index * 100}
                    className={`w-full sm:w-1/2 pl-10 sm:pl-0 ${
                      isEven ? 'sm:pl-10' : 'sm:pr-10'
                    }`}
                  >
                    <TiltCard
                      maxTilt={5}
                      glareOpacity={0.11}
                      className="stat-card-sheen w-full bg-slate-900/90 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/45 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4 group transition-all duration-300"
                    >
                      {/* Role & Company Header */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 shrink-0">
                              <Building2 className="w-4 h-4" />
                            </span>
                            <h3 className="font-heading font-bold text-lg text-white group-hover:text-teal-300 transition-colors leading-snug">
                              {exp.role}
                            </h3>
                          </div>
                          <p className="text-sm font-semibold text-teal-300 pl-9">
                            {exp.company}
                          </p>
                        </div>

                        <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300 flex items-center gap-1.5 whitespace-nowrap">
                            <Calendar className="w-3 h-3 text-teal-400" />
                            {exp.startDate} – {exp.endDate}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-[10px] font-mono uppercase tracking-wider font-semibold">
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      {/* Location Line */}
                      <div className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-teal-400/80 shrink-0" />
                        <span>{exp.location}</span>
                      </div>

                      {/* Executive Summary */}
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {exp.summary}
                      </p>

                      {/* Key Deliverables & Impact */}
                      <div className="space-y-2.5 pt-1">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold">
                          Key Contributions
                        </p>
                        {exp.highlights.map((item, hIdx) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed p-2.5 rounded-xl bg-slate-950/50 border border-slate-800/60 hover:border-teal-500/25 transition-colors"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Badges */}
                      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                        {exp.techStack.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg bg-slate-950/80 text-slate-300 text-[11px] font-mono border border-slate-800 hover:border-teal-500/40 hover:text-teal-300 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </TiltCard>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
