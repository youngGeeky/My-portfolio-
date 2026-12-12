const RIBBON_ITEMS = [
  'Backend Systems',
  'Applied AI',
  'Geospatial Intelligence',
  'Mobile & Web Delivery',
  'Quantitative Strategy',
  'End-to-End Execution',
];

export function MarqueeDivider() {
  return (
    <div
      aria-hidden="true"
      className="border-y border-[#E4E4E7] bg-[#F4F4F5]/70 overflow-hidden py-3.5 select-none"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {RIBBON_ITEMS.map((item) => (
              <span
                key={`${dupIndex}-${item}`}
                className="inline-flex items-center text-xs font-medium text-[#52525B] tracking-wide px-5 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="ml-10 text-[#A1A1AA]">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
