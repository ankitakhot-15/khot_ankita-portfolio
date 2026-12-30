import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto fade-in-panel"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto"
      >
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-950/60">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2.5 py-1 rounded-md bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono font-semibold shrink-0">
              {project.category}
            </span>
            <h3
              id="project-detail-title"
              className="font-heading font-bold text-lg text-white truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Banner / Image */}
        <div className="relative h-52 sm:h-60 bg-slate-950 overflow-hidden shrink-0">
          <img
            src={project.imageUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="photo-overlay-scrim absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent" />

          {project.liveUrl && (
            <div className="absolute bottom-4 right-4">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d-primary px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg hover:opacity-95 transition-opacity"
              >
                <ExternalLink className="w-4 h-4" />
                <span>
                  {project.liveUrl.includes('play.google.com')
                    ? 'View on Google Play'
                    : 'Live Preview'}
                </span>
              </a>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6 flex-1 text-slate-300 text-sm">
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PROJECT OVERVIEW</span>
            </h4>
            <p className="leading-relaxed text-slate-200 text-sm sm:text-base">
              {project.longDescription || project.description}
            </p>
          </div>

          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-3">
                KEY HIGHLIGHTS &amp; ARCHITECTURE
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200 leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-800 grid sm:grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-mono text-slate-400 mb-2">
                TECHNOLOGIES USED
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700/80 text-xs text-slate-200 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-mono text-slate-400 mb-2">
                TIMELINE &amp; CATEGORY
              </h4>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-teal-400" />
                  {project.updatedAt || 'Production Project'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
