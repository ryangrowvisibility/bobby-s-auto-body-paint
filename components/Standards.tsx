export default function Standards() {
  return (
    <section id="voice" className="border-b-2 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]">
      <div className="mx-auto max-w-[1400px] px-5 py-24">
        <div className="grid grid-cols-12 gap-4 border-b border-[var(--paper)]/30 pb-6">
          <div className="col-span-12 md:col-span-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
              § 03 / House Rules
            </p>
            <p className="mt-2 font-[var(--font-display)] text-[20px] uppercase">
              [ Statement ]
            </p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--hazard)]">
              ★ FROM THE OWNER, IN HIS OWN WORDS
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-10">
          <h2
            className="col-span-12 md:col-span-7 font-[var(--font-display)] uppercase leading-[0.85] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.6rem, 7vw, 6rem)" }}
          >
            Honest <br /> first<span className="text-[var(--hazard)]">.</span>
            <br /> Fast <br /> second<span className="text-[var(--hazard)]">.</span>
          </h2>
          <div className="col-span-12 md:col-span-5 space-y-5 font-[var(--font-body)] text-[18px] leading-[1.65] text-[var(--paper)]/85">
            <p>
              Most folks who walk in here have already gotten three or four estimates somewhere
              else. We hear it on the phone every week — “yours was the lowest by a lot.” That’s
              not a strategy. That’s what happens when the shop is small enough that the owner
              looks at the damage and writes the ticket himself.
            </p>
            <p>
              The military discount is on every job, every time, no asking twice. If you’re
              active duty, retired, reserve, or guard — show me the ID at the estimate, and the
              number drops on the spot.
            </p>
            <p>
              We do the work the way it ought to be done: tear down before you write the
              supplement, frame square before you spray the paint, mix the color in the booth
              before you commit it to the panel. If a job needs to take an extra day to be right,
              it takes the extra day.
            </p>
            <p className="font-[var(--font-mono)] text-[12px] uppercase tracking-[0.2em] text-[var(--paper)]/55">
              — Bobby, owner / on the floor / 1229 N Sierra Vista Ave
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
