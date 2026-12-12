import { ArrowUpRight } from 'lucide-react';
import { ProjectCategory, SKILL_GROUPS } from '../data/portfolio';

interface SkillsSectionProps {
  onFilterBySkill: (category: ProjectCategory) => void;
}

export function SkillsSection({ onFilterBySkill }: SkillsSectionProps) {
  const handleSkillClick = (category: ProjectCategory) => {
    onFilterBySkill(category);
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E4E4E7]">
          <div className="max-w-xl">
            <p className="text-xs font-mono text-[#52525B] tabular-nums mb-3">
              03. Technical Capabilities
            </p>
            <h2
              className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#09090B]"
              style={{ textWrap: 'balance' }}
            >
              Core stack and production tooling
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-sm">
            Select any capability below to filter matching projects above.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="space-y-4">
              <h3 className="text-xs font-mono font-medium text-[#52525B] pb-3 border-b border-[#E4E4E7]">
                {group.category}
              </h3>

              <ul className="space-y-2.5">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <button
                      type="button"
                      onClick={() => handleSkillClick(skill.relatedCategory)}
                      className="group w-full flex items-center justify-between gap-2 py-1.5 text-left text-sm font-medium text-[#09090B] hover:text-[#2563EB] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>{skill.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA] opacity-0 group-hover:opacity-100 group-hover:text-[#2563EB] transition-opacity duration-150 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
