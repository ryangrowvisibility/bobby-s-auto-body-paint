const SERVICES = [
  {
    code: "S-01",
    title: "Collision Repair",
    body:
      "Front-end, rear-end, and side-impact damage handled end-to-end. We disassemble what needs disassembling, source the parts, fix the metal, and put the car back together — without surprise items added at pickup.",
    tags: ["UNIBODY", "PANEL CUT-IN", "PARTS SOURCING"],
  },
  {
    code: "S-02",
    title: "Paint & Color Match",
    body:
      "Bobby mixes paint by hand against the factory code and verifies it on a panel before the gun touches the car. Edges are blended, not just lapped — the new color disappears into the old.",
    tags: ["FACTORY MATCH", "BLEND PAINTING", "CLEAR COAT"],
  },
  {
    code: "S-03",
    title: "Dent Removal",
    body:
      "Small dents go in and out. One customer dropped by, got a quote on the spot, and drove off thirty minutes later with the dent gone. Bigger dents we still pull and finish — no panel replaced unless one needs replacing.",
    tags: ["PDR", "PUSH-PULL", "30-MIN TURNAROUND"],
  },
  {
    code: "S-04",
    title: "Bumper Repair",
    body:
      "Cracks, scuffs, deep gouges, melted spots — the bumper is what the world sees first, so we don't shortcut it. Plastic-welded, refinished, and color-matched in-house instead of swapped for a generic shell.",
    tags: ["PLASTIC WELD", "REFINISH", "COLOR MATCH"],
  },
  {
    code: "S-05",
    title: "Frame Straightening",
    body:
      "Frame and unibody pull-and-measure work for cars that took a real hit. We check the structure square against factory tolerances before any cosmetic work goes on top — otherwise the paint outlives the alignment.",
    tags: ["UNIBODY PULL", "MEASUREMENT", "TOLERANCE CHECK"],
  },
  {
    code: "S-06",
    title: "Insurance Claim Handling",
    body:
      "At-fault and not-at-fault claims handled directly with the carrier. We document the damage, write the supplement, and back the customer up when the adjuster wants to short the estimate.",
    tags: ["AT-FAULT", "NOT-AT-FAULT", "SUPPLEMENTS"],
  },
  {
    code: "S-07",
    title: "General Auto Repair",
    body:
      "If a job touches body work and a few mechanical fixes overlap, Bobby handles them rather than sending the car somewhere else. Keeps the estimate honest and the car off the road for fewer days.",
    tags: ["MECHANICAL", "ON-SITE", "SINGLE TICKET"],
  },
];

export default function Services() {
  return (
    <section id="work" className="border-b-2 border-[var(--ink)]">
      <div className="mx-auto max-w-[1400px] px-5 py-20">
        {/* Section header */}
        <div className="grid grid-cols-12 gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div className="col-span-12 md:col-span-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              § 01 / Work Performed
            </p>
            <p className="mt-2 font-[var(--font-display)] text-[20px] uppercase">[ Schedule A ]</p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="font-[var(--font-display)] uppercase leading-[0.88] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Seven things
              <br /> we do, all the way<span className="text-[var(--hazard)]">.</span>
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-px bg-[var(--ink)] md:grid-cols-2 lg:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.code}
              className="lift bg-[var(--paper)] p-7 md:p-9"
            >
              <header className="flex items-baseline justify-between border-b border-[var(--ink)] pb-3">
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
                  CODE / {s.code}
                </span>
                <span aria-hidden className="font-[var(--font-mono)] text-[11px] tracking-[0.2em] text-[var(--hazard)]">
                  +++
                </span>
              </header>
              <h3 className="mt-5 font-[var(--font-display)] text-[28px] leading-[1] uppercase tracking-[-0.02em]">
                {s.title}
              </h3>
              <p className="mt-4 max-w-[48ch] font-[var(--font-body)] text-[16px] leading-[1.6] text-[var(--ink-2)]">
                {s.body}
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                {s.tags.map((t) => (
                  <li key={t} className="border border-[var(--ink)] px-2 py-1 text-[var(--ink)]">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* 8th cell — visible registration marker */}
          <article className="bg-[var(--ink)] p-7 md:p-9 text-[var(--paper)]">
            <header className="flex items-baseline justify-between border-b border-[var(--paper)]/40 pb-3">
              <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
                CODE / S-00
              </span>
              <span aria-hidden className="font-[var(--font-mono)] text-[11px] tracking-[0.2em] text-[var(--hazard)]">
                ®
              </span>
            </header>
            <p className="mt-5 font-[var(--font-display)] text-[28px] leading-[1.05] uppercase">
              The estimate <br />is free<span className="text-[var(--hazard)]">.</span>
            </p>
            <p className="mt-4 max-w-[40ch] font-[var(--font-body)] text-[16px] leading-[1.55] text-[var(--paper)]/80">
              Bring the car by, drop a photo on the phone, or pull up while we&apos;re open. Bobby
              looks, measures, and writes you the lowest honest number first time.
            </p>
            <a
              href="tel:+15594537051"
              className="btn-press mt-7 inline-flex items-center gap-3 border-2 border-[var(--paper)] bg-[var(--hazard)] px-5 py-3 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em] text-[var(--paper)]"
            >
              Call (559) 453-7051 <span aria-hidden>↗</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
