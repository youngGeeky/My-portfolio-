import { ArrowDownRight, Github } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section id="top" className="pt-12 pb-16 lg:pt-20 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#52525B] mb-5">
                {PROFILE.name} · Lagos State University · Computer Science
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#09090B] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                {PROFILE.headline}
              </h1>

              <p className="text-base lg:text-lg text-[#52525B] leading-relaxed max-w-[60ch] mb-10">
                {PROFILE.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Explore selected work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg hover:border-[#09090B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right column: Matching-height editorial showcase */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#E4E4E7] bg-[#18181B]">
              <SafeImage
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                fallbackTitle="Omotomiwa Olododo — Engineering Studio"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column metric strip below the hero split */}
        <div className="mt-14 pt-10 border-t border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-mono text-2xl lg:text-3xl font-medium tracking-tight text-[#09090B] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#09090B]">
                {metric.label}
              </div>
              <p className="text-xs text-[#52525B] leading-relaxed">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
