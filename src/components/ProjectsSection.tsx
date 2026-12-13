import { ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
  onRequestAccess: (projectTitle: string) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All systems' },
  { id: 'backend', label: 'Backend & web' },
  { id: 'ai', label: 'Applied AI' },
  { id: 'geospatial', label: 'Geospatial & quant' },
];

export function ProjectsSection({
  activeCategory,
  onSelectCategory,
  onSelectProject,
  onRequestAccess,
}: ProjectsSectionProps) {
  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header + Filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4E4E7]">
          <div className="max-w-xl">
            <p className="text-xs font-mono text-[#52525B] tabular-nums mb-3">
              01. Selected Work
            </p>
            <h2
              className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#09090B]"
              style={{ textWrap: 'balance' }}
            >
              Systems engineered from architecture to deployment
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F4F5] rounded-lg border border-[#E4E4E7] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-white text-[#09090B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#09090B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isFeaturedWide =
              project.featured && activeCategory === 'all';

            return (
              <article
                key={project.id}
                className={`group flex flex-col bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden transition-colors duration-150 hover:border-[#A1A1AA] ${
                  isFeaturedWide ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Visual showcase */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title} case study`}
                  className={`relative block w-full text-left overflow-hidden bg-[#18181B] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB] ${
                    isFeaturedWide
                      ? 'lg:col-span-7 min-h-[260px] lg:min-h-full'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </button>

                {/* Editorial Details */}
                <div
                  className={`p-7 lg:p-8 flex flex-col justify-between gap-6 ${
                    isFeaturedWide ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div className="space-y-4">
                    {/* Clean unboxed metadata line */}
                    <div className="flex items-center gap-2 text-xs text-[#52525B]">
                      <span className="font-mono tabular-nums text-[#09090B] font-medium">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#09090B]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left hover:text-[#2563EB] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-1.5 text-sm text-[#52525B]">
                        {project.subtitle}
                      </p>
                    </div>

                    {project.lead && (
                      <p className="text-sm text-[#27272A] leading-relaxed">
                        {project.lead}
                      </p>
                    )}

                    <ul className="space-y-2 pt-1 text-sm text-[#3F3F46] leading-relaxed">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="text-[#A1A1AA] select-none mt-0.5"
                          >
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack & Action footer */}
                  <div className="pt-5 border-t border-[#E4E4E7] space-y-4">
                    {/* Unboxed typographic stack list (Zero-Pill Discipline) */}
                    <p className="font-mono text-xs text-[#52525B] leading-relaxed">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] hover:text-[#2563EB] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          <span>Architecture &amp; details</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                          >
                            <span>Visit live app</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : null}
                      </div>

                      {project.accessType === 'private-request' ? (
                        <button
                          type="button"
                          onClick={() => onRequestAccess(project.title)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#09090B] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>Private · Request access</span>
                        </button>
                      ) : project.accessType === 'public-github' && project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          <span>{project.accessLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
