const MARQUEE_ITEMS = [
  'News Writing',
  'Article Writing',
  'Journalism',
  'Field Reporting',
  'Content Creation',
  'Digital Communication',
];

export function MarqueeDivider() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-[#EAD2D9] bg-[#FDF4F6] py-3.5 text-xs font-medium tracking-wide text-[#8E4457] sm:text-sm"
    >
      <div className="animate-marquee">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center gap-6 pr-6">
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${loopIndex}-${item}`} className="flex items-center gap-6 whitespace-nowrap">
                <span>{item}</span>
                <span className="text-[#D99FAC]">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
