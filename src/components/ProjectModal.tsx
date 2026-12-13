import { useEffect } from 'react';
import { ArrowUpRight, Lock, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestAccess: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestAccess,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E4E4E7] bg-[#FAFAFA] shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#52525B]">
            <span className="font-mono tabular-nums font-medium text-[#09090B]">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#09090B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto">
          <div className="aspect-[16/9] w-full bg-[#18181B] border-b border-[#E4E4E7]">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B]"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#52525B]">
                {project.subtitle}
              </p>
            </div>

            {project.lead && (
              <p className="text-base text-[#09090B] leading-relaxed">
                {project.lead}
              </p>
            )}

            <div className="pt-4 border-t border-[#E4E4E7] grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 space-y-3">
                <h4 className="text-xs font-mono font-medium text-[#52525B]">
                  Key Engineering Details
                </h4>
                <ul className="space-y-2.5 text-sm text-[#27272A] leading-relaxed">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-[#A1A1AA] select-none mt-0.5"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5 space-y-4">
                <div>
                  <h4 className="text-xs font-mono font-medium text-[#52525B] mb-2">
                    Architecture Summary
                  </h4>
                  <p className="text-sm text-[#3F3F46] leading-relaxed">
                    {project.architectureSummary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-medium text-[#52525B] mb-2">
                    Technology Stack
                  </h4>
                  <p className="font-mono text-xs text-[#09090B] leading-relaxed">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-5 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
              {project.accessType === 'private-request' ? (
                <>
                  <span className="inline-flex items-center gap-2 text-xs text-[#52525B]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{project.accessLabel}</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg hover:border-[#09090B] transition-colors"
                      >
                        <span>Visit live app</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestAccess(project.title);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span>Request repository access</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : project.accessType === 'public-github' && project.githubUrl ? (
                <>
                  <span className="text-xs text-[#52525B]">
                    Open-source repository on GitHub
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#09090B] rounded-lg hover:bg-[#2563EB] transition-colors"
                  >
                    <span>{project.accessLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </>
              ) : (
                <>
                  <span className="text-xs text-[#52525B]">
                    MQL5 Expert Advisor &amp; Python backtesting pipeline
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestAccess(project.title);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#09090B] rounded-lg hover:bg-[#2563EB] transition-colors cursor-pointer"
                  >
                    <span>Ask about backtest methodology</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
