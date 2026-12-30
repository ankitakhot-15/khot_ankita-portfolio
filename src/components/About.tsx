import React, { useState } from 'react';
import {
  User,
  CheckCircle2,
  Lightbulb,
  Compass,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  Terminal,
  Award,
} from 'lucide-react';
import { PortfolioData } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard } from './TiltCard';

interface AboutProps {
  portfolio: PortfolioData;
}

export const About: React.FC<AboutProps> = ({ portfolio }) => {
  const { profile } = portfolio;
  const [activeTab, setActiveTab] = useState<
    'overview' | 'strengths' | 'philosophy' | 'journey'
  >('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'strengths', label: 'Core Strengths', icon: CheckCircle2 },
    { id: 'philosophy', label: 'Philosophy', icon: Lightbulb },
    { id: 'journey', label: 'Journey', icon: Compass },
  ] as const;

  return (
    <section
      id="about"
      className="section-glow-rule py-20 relative bg-slate-900/30 border-b border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>PROFILE_SUMMARY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
            About <span className="text-teal-400">{profile.name}</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Flutter Developer with {profile.stats.experienceYears} Years of Experience
            building Android, iOS &amp; Flutter Web applications.
          </p>
        </ScrollReveal>

        {/* Editorial Split Lead Narrative (inspired by video Background band) */}
        <ScrollReveal
          delay={50}
          className="stat-card-sheen mb-10 p-6 sm:p-8 rounded-2xl bg-slate-900/75 backdrop-blur-md border border-slate-800/85 border-l-4 border-l-teal-400 shadow-xl grid md:grid-cols-12 gap-4 md:gap-8 items-start"
        >
          <div className="md:col-span-3">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-teal-400 font-semibold">
              Background
            </span>
          </div>
          <div className="md:col-span-9">
            <p className="text-slate-100 text-base sm:text-xl leading-relaxed font-medium">
              I engineer reliable cross-platform{' '}
              <span className="text-teal-400 font-semibold">Flutter apps</span>{' '}
              end-to-end—from{' '}
              <span className="text-teal-300">GetX clean architecture</span> and
              live GPS tracking to Razorpay payments, Firebase real-time sync, and
              production releases on the{' '}
              <span className="text-emerald-400 font-semibold">
                Google Play Store
              </span>
              .
            </p>
          </div>
        </ScrollReveal>

        {/* Content Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Contact & Highlights Card (Cols 1-4) */}
          <ScrollReveal direction="left" className="lg:col-span-4">
          <TiltCard maxTilt={6} className="stat-card-sheen bg-slate-900/85 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/40 rounded-2xl p-6 shadow-xl space-y-6 transition-colors">
            <h3 className="font-heading font-semibold text-lg text-white border-b border-slate-800 pb-3 flex items-center justify-between">
              <span>Quick Contact Info</span>
              <Sparkles className="w-4 h-4 text-teal-400" />
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-slate-800 text-teal-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">LOCATION</p>
                  <p className="text-slate-200 font-medium">{profile.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-slate-800 text-teal-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-400 font-mono">DIRECT EMAIL</p>
                  <a
                    href={`mailto:${profile.socials.email}`}
                    className="text-teal-300 hover:underline font-medium text-xs sm:text-sm truncate block"
                  >
                    {profile.socials.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">PHONE NUMBER</p>
                  <a
                    href="tel:+919096863092"
                    className="text-slate-200 hover:text-indigo-300 font-medium"
                  >
                    {profile.socials.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-slate-800 text-emerald-400 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">QUALIFICATION</p>
                  <p className="text-slate-200 font-medium text-xs">
                    MCA Graduate (2025)
                  </p>
                  <p className="text-[11px] text-slate-400">
                    DY Patil Univ, Talsande, Kolhapur
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Key Badges */}
            <div className="pt-4 border-t border-slate-800/80">
              <p className="text-xs font-mono text-slate-400 mb-2">PRIMARY EXPERTISE</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2.5 py-1 rounded-md bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs">
                  Flutter &amp; GetX
                </span>
                <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs">
                  Firebase &amp; FCM
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                  Google Maps
                </span>
                <span className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
                  Razorpay &amp; APIs
                </span>
              </div>
            </div>
          </TiltCard>
          </ScrollReveal>

          {/* Right Side: Interactive Tabs Container (Cols 5-12) */}
          <ScrollReveal direction="right" delay={80} className="lg:col-span-8">
          <div className="stat-card-sheen bg-slate-900/85 backdrop-blur-md border border-slate-800/90 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col min-h-[380px]">
            {/* Tab Navigation Row */}
            <div
              role="tablist"
              aria-label="Profile details"
              className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4 mb-6"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isCurrent = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-teal-500 text-slate-950 font-semibold shadow-md shadow-teal-500/20'
                        : 'bg-slate-800/60 text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Display */}
            <div className="flex-1 space-y-4">
              {activeTab === 'overview' && (
                <div className="space-y-4 fade-in-panel">
                  <p className="text-slate-200 text-base leading-relaxed">
                    {profile.bio}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {profile.aboutDetails.overview}
                  </p>
                </div>
              )}

              {activeTab === 'strengths' && (
                <div className="space-y-3 fade-in-panel">
                  <p className="text-xs font-mono text-teal-400 uppercase tracking-wider mb-2 font-semibold">
                    Core Technical Pillars
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {profile.aboutDetails.strengths.map((strength, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-teal-500/35 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                        <span className="text-slate-200 text-xs sm:text-sm font-medium">
                          {strength}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'philosophy' && (
                <div className="space-y-4 fade-in-panel">
                  <div className="p-4 rounded-xl bg-teal-500/5 border border-teal-500/20">
                    <p className="text-teal-200 text-sm sm:text-base italic leading-relaxed">
                      &ldquo;{profile.aboutDetails.philosophy}&rdquo;
                    </p>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Primary Focus: Cross-platform Flutter application development, API
                    integration, third-party service integration, location-based
                    features, and mobile application maintenance.
                  </p>
                </div>
              )}

              {activeTab === 'journey' && (
                <div className="space-y-4 fade-in-panel">
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {profile.aboutDetails.journey}
                  </p>
                  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 space-y-2">
                    <p className="font-mono text-teal-400 font-semibold">
                      KEY MILESTONES:
                    </p>
                    <p>
                      • <strong>May 2026 – Nov 2026:</strong> Freelance Flutter
                      Developer — Hrudaya Travels (Badali Driver Module) &amp;
                      Tracker Company Customer App
                    </p>
                    <p>
                      • <strong>1.5 Years:</strong> Flutter Developer at Ascensify
                      Technology, Kolhapur — Vatsalya Farms, Yucca, Om Swaroop Oil
                      &amp; BNI Web App
                    </p>
                    <p>
                      • <strong>2025:</strong> Master of Computer Applications (MCA),
                      DY Patil Agriculture &amp; Technical University, Talsande,
                      Kolhapur
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
