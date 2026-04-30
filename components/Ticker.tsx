const ITEMS = [
  "COLLISION REPAIR",
  "PANEL REPLACEMENT",
  "BUMPER REPAIR",
  "PAINT MATCH BY HAND",
  "DENT REMOVAL",
  "FRAME STRAIGHTENING",
  "INSURANCE CLAIMS",
  "MILITARY DISCOUNT HONORED",
  "SAME-DAY SMALL DENT",
  "FREE ESTIMATES",
  "1229 N SIERRA VISTA AVE",
  "FRESNO CA 93703",
];

export default function Ticker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="border-b-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] overflow-hidden">
      <div className="flex whitespace-nowrap ticker-track will-change-transform">
        {row.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 px-6 py-3 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.2em]"
          >
            <span className="text-[var(--hazard)]">+</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
