import { LEADERSHIP } from '../data/portfolio';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-24 bg-white border-y border-[#E4E4E7]"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="pb-10 border-b border-[#E4E4E7]">
          <p className="text-xs font-mono text-[#52525B] tabular-nums mb-3">
            02. Leadership &amp; Community
          </p>
          <h2
            className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#09090B]"
            style={{ textWrap: 'balance' }}
          >
            Teaching, robotics, and technical stewardship
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {LEADERSHIP.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-8 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#52525B] mb-4">
                  <span className="font-mono tabular-nums font-medium text-[#09090B]">
                    {item.index}
                  </span>
                  <span className="font-mono tabular-nums">{item.period}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#09090B]">
                  {item.organization}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#2563EB]">
                  {item.role}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#3F3F46] leading-relaxed">
                  {item.highlights.map((point) => (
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
