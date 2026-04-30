const STEPS = [
  {
    n: "01",
    head: "Walk-in Estimate",
    body:
      "Stop by 1229 N Sierra Vista or send a photo to the shop number. Bobby looks at the damage, asks two or three questions about the hit, and writes you a number on the spot. No hold music, no portal logins, no email-back-tomorrow.",
  },
  {
    n: "02",
    head: "Carrier or Cash",
    body:
      "If insurance is involved we coordinate the claim — at-fault, not-at-fault, or third-party. If it’s out-of-pocket we tell you what the cheaper-but-honest version of the repair looks like, and what the right-way version looks like, and you choose.",
  },
  {
    n: "03",
    head: "Tear-down & Supplements",
    body:
      "Once the car is on the lift we pull the panels and find what hides behind them. Surprises get documented and shown to you (or the adjuster) before any new work goes on the ticket — never after the fact.",
  },
  {
    n: "04",
    head: "Metal & Frame",
    body:
      "Frame straightening and panel pulling first, before anything cosmetic. We measure the unibody square against tolerance and only then move on to bodywork — otherwise the paint outlives the geometry.",
  },
  {
    n: "05",
    head: "Paint, Mixed by Hand",
    body:
      "Bobby mixes the color against the factory code, sprays a test panel, checks it in shop light and daylight, then locks the formula. Edges get blended into the existing paint instead of stopping at the panel seam.",
  },
  {
    n: "06",
    head: "Reassembly & Detail",
    body:
      "Trim, lights, badges, gaskets — everything goes back the way the factory had it. The car gets washed and the bay gets vacuumed before you take the keys. We don’t hand a freshly painted car back covered in compound dust.",
  },
  {
    n: "07",
    head: "Final Walk-around",
    body:
      "Before you drive off, we walk the car together in daylight at the curb. If anything is off — paint flake in the clear, a wandering line — we fix it now, not next week. Bobby’s name is on the wall; the work has to match it.",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      <div className="mx-auto max-w-[1400px] px-5 py-20">
        <div className="grid grid-cols-12 gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div className="col-span-12 md:col-span-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              § 02 / Procedure
            </p>
            <p className="mt-2 font-[var(--font-display)] text-[20px] uppercase">[ Form-100 ]</p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="font-[var(--font-display)] uppercase leading-[0.88] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              How a car gets <br />
              fixed here<span className="text-[var(--hazard)]">.</span>
            </h2>
          </div>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-px bg-[var(--ink)] md:grid-cols-2">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="bg-[var(--paper)] p-7 md:p-8 grid grid-cols-12 gap-4"
            >
              <div className="col-span-3 md:col-span-2 border-r border-[var(--ink)] pr-3">
                <p
                  className="font-[var(--font-display)] uppercase leading-[0.85]"
                  style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)" }}
                >
                  {s.n}
                </p>
                {i === STEPS.length - 1 && (
                  <p className="mt-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--hazard)]">
                    LAST STEP +++
                  </p>
                )}
              </div>
              <div className="col-span-9 md:col-span-10">
                <h3 className="font-[var(--font-display)] text-[22px] uppercase leading-[1] tracking-[-0.02em]">
                  {s.head}
                </h3>
                <p className="mt-3 max-w-[58ch] font-[var(--font-body)] text-[16px] leading-[1.6] text-[var(--ink-2)]">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
