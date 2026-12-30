import React, { useEffect } from 'react';
import {
  X,
  Mail,
  Phone,
  MapPin,
  FileText,
  Briefcase,
  GraduationCap,
  Layers,
  Download,
  ExternalLink,
  Smartphone,
  Globe,
  CheckCircle2,
  FolderKanban,
} from 'lucide-react';
import { PortfolioData } from '../types';
import { RESUME_PDF_URL } from '../data/initialData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolio: PortfolioData;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  portfolio,
}) => {
  const { profile, experiences, education } = portfolio;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto fade-in-panel no-print-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="stat-card-sheen bg-slate-900 border border-slate-800/90 rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto print:max-h-none print:overflow-visible print:border-none print:shadow-none print:bg-white print:text-black"
      >
        {/* Executive Toolbar Header — Hidden in Print */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-950/90 no-print shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/25 text-teal-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="font-heading font-bold text-sm sm:text-lg text-white truncate"
              >
                {profile.name} — Resume
              </h3>
              <p className="text-[11px] font-mono text-slate-400 truncate">
                {profile.title} · {profile.stats.experienceYears} Years Experience
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={RESUME_PDF_URL}
              download="Ankita_Khot_Resume.pdf"
              className="btn-3d-primary px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap"
              title="Open original PDF file in a new browser tab"
            >
              <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
              <span>Open PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Native Executive Resume Document (Zero iframe — Never blocked by Chrome) */}
        <div
          id="resume-document"
          className="p-5 sm:p-8 lg:p-10 overflow-y-auto flex-1 space-y-7 bg-slate-950 text-slate-200 text-sm print:bg-white print:text-black print:p-0 print:overflow-visible fade-in-panel"
        >
          {/* Resume Hero Header Banner */}
          <div className="relative rounded-2xl bg-slate-900/85 border border-slate-800/90 print:bg-white print:border-slate-300 p-5 sm:p-6 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-indigo-500 print:hidden"
            />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 min-w-0">
                <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white print:text-black tracking-tight">
                  {profile.name}
                </h1>
                <p className="text-teal-400 print:text-teal-700 font-semibold text-base sm:text-lg">
                  {profile.title} · {profile.stats.experienceYears} Years of Experience
                </p>
                <p className="text-slate-400 print:text-slate-600 text-xs leading-relaxed">
                  Android · iOS · Flutter Web · Dart · GetX · Firebase · Google Maps
                  · Razorpay
                </p>
              </div>

              <div className="space-y-2 text-xs text-slate-300 print:text-slate-800 font-mono shrink-0 bg-slate-950/70 print:bg-slate-50 border border-slate-800 print:border-slate-300 p-4 rounded-xl max-w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="w-3.5 h-3.5 text-teal-400 print:text-teal-700 shrink-0" />
                  <a
                    href={`mailto:${profile.socials.email}`}
                    className="hover:text-teal-300 hover:underline truncate"
                  >
                    {profile.socials.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-indigo-400 print:text-indigo-700 shrink-0" />
                  <a
                    href="tel:+919096863092"
                    className="hover:text-indigo-300 hover:underline"
                  >
                    {profile.socials.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 print:text-emerald-700 shrink-0" />
                  <span className="truncate">{profile.location}</span>
                </div>
                {profile.socials.website && (
                  <div className="flex items-center gap-2 min-w-0">
                    <Globe className="w-3.5 h-3.5 text-teal-400 print:text-teal-700 shrink-0" />
                    <a
                      href={profile.socials.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-teal-300 hover:underline truncate"
                    >
                      Live Portfolio
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Education Quick Highlight */}
          <section className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-teal-400 print:text-teal-800 flex items-center gap-2 border-b border-slate-800 print:border-slate-300 pb-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-wrap items-baseline justify-between gap-2 p-4 rounded-xl bg-slate-900/70 border border-slate-800/90 print:bg-white print:border-slate-300"
              >
                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm sm:text-base text-white print:text-black">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-slate-400 print:text-slate-700 mt-0.5">
                    {edu.institution}
                  </p>
                </div>
                <span className="text-xs font-mono text-teal-300 print:text-teal-800 bg-teal-500/10 px-2.5 py-1 rounded-lg border border-teal-500/20 print:border-slate-300 shrink-0">
                  {edu.graduationYear}
                </span>
              </div>
            ))}
          </section>

          {/* Professional Summary */}
          <section className="space-y-2.5">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-teal-400 print:text-teal-800 border-b border-slate-800 print:border-slate-300 pb-2">
              Professional Summary
            </h2>
            <p className="text-slate-300 print:text-slate-800 text-xs sm:text-sm leading-relaxed">
              {profile.bio} {profile.aboutDetails.overview}
            </p>
          </section>

          {/* Technical Skills Grid */}
          <section className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-teal-400 print:text-teal-800 flex items-center gap-2 border-b border-slate-800 print:border-slate-300 pb-2">
              <Layers className="w-4 h-4" /> Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { label: 'Programming & Framework', value: 'Dart · Flutter (Android, iOS, Web)' },
                { label: 'State Management', value: 'GetX · Modular Controllers' },
                { label: 'API & Backend', value: 'REST APIs · Firebase (Firestore, RTDB, FCM)' },
                { label: 'Integrations', value: 'Google Maps · GPS Tracking · Razorpay · Invoices' },
                { label: 'Architecture', value: 'Clean Architecture · Repository Pattern' },
                { label: 'Tools', value: 'Git · GitHub · Android Studio · VS Code' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 print:bg-slate-50 print:border-slate-300"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-teal-400 print:text-teal-800 font-semibold">
                    {item.label}
                  </p>
                  <p className="text-slate-200 print:text-slate-800 font-medium mt-1">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section className="space-y-4">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-teal-400 print:text-teal-800 flex items-center gap-2 border-b border-slate-800 print:border-slate-300 pb-2">
              <Briefcase className="w-4 h-4" /> Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-900/75 border border-slate-800/90 print:bg-white print:border-slate-300 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-base text-white print:text-black">
                        {exp.role}{' '}
                        <span className="text-teal-400 print:text-teal-700 font-semibold">
                          | {exp.company}
                        </span>
                      </h3>
                      <p className="text-[11px] font-mono text-slate-400 print:text-slate-600 mt-0.5">
                        {exp.location} · {exp.type}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-slate-300 print:text-slate-700 bg-slate-950/70 print:bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-800 print:border-slate-300 whitespace-nowrap shrink-0">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>

                  <ul className="space-y-2 pt-1 text-xs text-slate-300 print:text-slate-800 leading-relaxed">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 print:text-teal-700 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Live Google Play Store Release Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href="https://play.google.com/store/apps/details?id=user.traker.live"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 hover:border-emerald-400/50 text-emerald-300 print:text-emerald-800 transition-colors text-xs"
              >
                <span className="flex items-center gap-2 font-medium min-w-0 truncate">
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span className="truncate">Tracker Company — Google Play</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.vatsalya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 hover:border-emerald-400/50 text-emerald-300 print:text-emerald-800 transition-colors text-xs"
              >
                <span className="flex items-center gap-2 font-medium min-w-0 truncate">
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span className="truncate">Vatsalya Farms — Google Play</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </section>

          {/* Selected Projects */}
          <section className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-teal-400 print:text-teal-800 flex items-center gap-2 border-b border-slate-800 print:border-slate-300 pb-2">
              <FolderKanban className="w-4 h-4" /> Selected Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 print:text-slate-800">
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 print:bg-slate-50 print:border-slate-300">
                <p className="font-heading font-semibold text-sm text-white print:text-black">
                  Yucca Application
                </p>
                <p className="mt-1 leading-relaxed">
                  Location-verified order management with employee &amp; distributor
                  roles, in-store photo + GPS proof, PDF invoices, and admin panel.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 print:bg-slate-50 print:border-slate-300">
                <p className="font-heading font-semibold text-sm text-white print:text-black">
                  Om Swaroop Oil
                </p>
                <p className="mt-1 leading-relaxed">
                  Role-based salesman tracking, live GPS coupon validation, barcode
                  scanning, attendance, advance requests, and distance payouts.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 print:bg-slate-50 print:border-slate-300 sm:col-span-2">
                <p className="font-heading font-semibold text-sm text-white print:text-black">
                  BNI Web Application (Flutter Web)
                </p>
                <p className="mt-1 leading-relaxed">
                  Role-based platform with User, Admin, and Supervisor access,
                  WhatsApp messaging, referral tracking, Conclave &amp; round
                  management, and Excel upload/download.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
