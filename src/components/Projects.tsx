import React, { useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  Sparkles,
  Grid,
  List,
  Eye,
  FolderGit2,
  Smartphone,
} from 'lucide-react';
import { PortfolioData, ProjectItem } from '../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import { TiltCard } from './TiltCard';
import { ScrollReveal } from './ScrollReveal';

interface ProjectsProps {
  portfolio: PortfolioData;
}

export const Projects: React.FC<ProjectsProps> = ({ portfolio }) => {
  const { projects } = portfolio;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    const ordered = ['Mobile', 'Web', 'Full Stack', 'Cloud/API', 'Open Source'].filter(
      (cat) => present.has(cat as ProjectItem['category'])
    );
    return ['All', 'Featured', ...ordered];
  }, [projects]);

  const filteredProjects = projects.filter((project) => {
    let matchesCat = true;
    if (selectedCategory === 'Featured') {
      matchesCat = project.featured;
    } else if (selectedCategory !== 'All') {
      matchesCat = project.category === selectedCategory;
    }
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      project.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <section
      id="projects"
      className="section-glow-rule py-20 relative bg-slate-900/40 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO_SHOWCASE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
            Things I&apos;ve <span className="text-teal-400">Shipped</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Explore production Flutter mobile apps, Flutter Web portals, ride-booking
            platforms, and live Google Play Store releases.
          </p>
        </ScrollReveal>

        {/* Filters and Controls Row */}
        <ScrollReveal delay={60} className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-teal-500 text-slate-950 font-semibold shadow-md shadow-teal-500/25 scale-[1.03]'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-teal-500/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search & Layout View Toggle */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-teal-500/20 text-teal-300'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-teal-500/20 text-teal-300'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid View Mode */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} delay={(index % 3) * 70} className="h-full">
                <TiltCard
                  maxTilt={6}
                  glareOpacity={0.12}
                  className="stat-card-sheen w-full h-full bg-slate-900/90 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/50 rounded-2xl overflow-hidden shadow-xl flex flex-col group transition-all duration-300"
                >
                  {/* Image Header */}
                  <div
                    onClick={() => setActiveModalProject(project)}
                    className="relative h-48 overflow-hidden bg-slate-950 cursor-pointer"
                  >
                    {failedImages[project.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 text-center">
                        <Smartphone className="w-7 h-7 text-teal-400 mb-2" />
                        <span className="text-xs font-medium text-slate-300">
                          {project.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                      />
                    )}
                    <div className="photo-overlay-scrim absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/15 to-transparent" />

                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="photo-badge-dark px-2.5 py-1 rounded-md bg-slate-950/85 backdrop-blur-md border border-slate-700/80 text-teal-300 text-[11px] font-mono font-semibold">
                        {project.category}
                      </span>
                      {project.liveUrl?.includes('play.google.com') && (
                        <span className="photo-badge-dark px-2 py-1 rounded-md bg-emerald-950/90 backdrop-blur-md border border-emerald-500/45 text-emerald-300 text-[10px] font-mono font-semibold">
                          Google Play
                        </span>
                      )}
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-3 right-3">
                        <span className="photo-badge-dark px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-mono font-bold flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Featured
                        </span>
                      </div>
                    )}

                    {/* Subtle hover inspect cue */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-3 px-4 flex justify-end opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="photo-badge-dark badge-label px-2.5 py-1 rounded-lg bg-slate-950/85 border border-teal-400/35 text-[11px] font-mono text-white backdrop-blur-md">
                        Inspect Details →
                      </span>
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3
                        onClick={() => setActiveModalProject(project)}
                        className="font-heading font-bold text-lg text-white group-hover:text-teal-300 transition-colors cursor-pointer leading-snug"
                      >
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 4).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300 text-[11px] font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-400 text-[11px] font-mono">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Actions Footer */}
                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-mono text-[11px] text-slate-400 truncate">
                        {project.updatedAt || project.category}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors flex items-center gap-1.5 text-[11px] font-medium cursor-pointer whitespace-nowrap"
                          title="View Project Details"
                        >
                          <Eye className="w-3.5 h-3.5 text-teal-400" />
                          <span>Details</span>
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-300 hover:bg-teal-500/20 transition-colors"
                            title={
                              project.liveUrl.includes('play.google.com')
                                ? 'View on Google Play'
                                : 'Open Live Site'
                            }
                            aria-label={
                              project.liveUrl.includes('play.google.com')
                                ? `View ${project.title} on Google Play`
                                : `Open live preview for ${project.title}`
                            }
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          /* List View Mode */
          <div className="space-y-4">
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} delay={index * 45}>
                <TiltCard
                  maxTilt={4}
                  glareOpacity={0.08}
                  className="bg-slate-900/90 border border-slate-800 hover:border-teal-500/50 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono">
                        {project.category}
                      </span>
                      <h3 className="font-heading font-bold text-base text-white">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 text-xs sm:text-sm">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:text-teal-300 hover:bg-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-300 hover:bg-teal-500/20"
                        title={
                          project.liveUrl.includes('play.google.com')
                            ? 'View on Google Play'
                            : 'Open Live Site'
                        }
                        aria-label={
                          project.liveUrl.includes('play.google.com')
                            ? `View ${project.title} on Google Play`
                            : `Open live preview for ${project.title}`
                        }
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 border border-slate-800 rounded-2xl space-y-3">
            <p className="text-slate-400 text-sm">
              No projects found matching current filter/search.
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

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
