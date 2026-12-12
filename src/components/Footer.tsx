import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onOpenContact: (subject?: string) => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-[#09090B] text-[#FAFAFA] border-t border-[#27272A]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#27272A]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono text-[#A1A1AA]">
              Contact &amp; Availability
            </p>
            <h2
              className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Open to backend engineering, applied AI collaborations, and technical roles.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end lg:items-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Mail className="w-4 h-4" />
                <span>Send a message</span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-[#FAFAFA] border border-[#27272A] rounded-lg hover:border-[#71717A] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <p className="font-mono text-xs text-[#A1A1AA]">
              {PROFILE.email}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Computer Science, LASU.
          </p>
          <div className="flex items-center gap-6">
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#leadership" className="hover:text-white transition-colors">
              Leadership
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
