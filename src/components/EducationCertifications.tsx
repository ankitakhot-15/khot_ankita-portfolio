import React from 'react';
import {
  GraduationCap,
  Award,
  ShieldCheck,
  Calendar,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { PortfolioData } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard } from './TiltCard';

interface EducationCertificationsProps {
  portfolio: PortfolioData;
}

export const EducationCertifications: React.FC<EducationCertificationsProps> = ({
  portfolio,
}) => {
  const { education, certifications } = portfolio;

  return (
    <section
      id="education"
      className="section-glow-rule py-20 relative bg-slate-900/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC_&amp;_CREDENTIALS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
            Education &amp; <span className="text-teal-400">Certifications</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Academic qualifications and hands-on engineering focus across mobile and
            cloud technologies.
          </p>
        </ScrollReveal>

        {/* Dual Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column: Education */}
          <ScrollReveal direction="left" className="space-y-6">
            <h3 className="font-heading font-bold text-xl text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <GraduationCap className="w-5 h-5 text-teal-400" />
              <span>Degree &amp; Academics</span>
            </h3>

            <div className="space-y-4">
              {education.map((edu) => (
                <TiltCard
                  key={edu.id}
                  maxTilt={6}
                  glareOpacity={0.11}
                  className="stat-card-sheen bg-slate-900/90 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/45 rounded-2xl p-6 shadow-xl space-y-3 group transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-heading font-bold text-base text-white group-hover:text-teal-300 transition-colors">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-medium text-teal-300">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 shrink-0">
                      Graduated {edu.graduationYear}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {edu.location}
                    </span>
                    {edu.gpaOrHonors && (
                      <span className="text-teal-400 font-semibold">
                        • {edu.gpaOrHonors}
                      </span>
                    )}
                  </div>

                  {edu.details && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 border-t border-slate-800/80">
                      {edu.details}
                    </p>
                  )}
                </TiltCard>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Column: Certifications */}
          <ScrollReveal direction="right" delay={80} className="space-y-6">
            <h3 className="font-heading font-bold text-xl text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <Award className="w-5 h-5 text-indigo-400" />
              <span>Specializations &amp; Focus</span>
            </h3>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <TiltCard
                  key={cert.id}
                  maxTilt={6}
                  glareOpacity={0.11}
                  className="stat-card-sheen bg-slate-900/90 backdrop-blur-md border border-slate-800/90 hover:border-indigo-500/45 rounded-2xl p-5 shadow-xl flex items-center justify-between gap-4 group transition-all duration-300"
                >
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading font-bold text-sm sm:text-base text-white group-hover:text-indigo-300 transition-colors break-words">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">
                        Source: <span className="text-slate-200">{cert.issuer}</span>
                      </p>
                      <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" /> {cert.date}
                      </span>
                    </div>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
                      title="Verify Credential"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </TiltCard>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
