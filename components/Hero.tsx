export default function Hero() {
  return (
    <section className="relative border-b-2 border-[var(--ink)]">
      {/* Hazard stripe at the very top of the hero */}
      <div className="h-3 stripes" aria-hidden />

      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-px px-5 pt-10 pb-0">
        {/* Doc-style metadata bar */}
        <div className="col-span-12 grid grid-cols-12 gap-4 border-b border-[var(--ink)] pb-4 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--ink)]">
          <span className="col-span-3">Doc / Bobby&apos;s Auto Body & Paint</span>
          <span className="col-span-3 text-[var(--steel)]">FILED 2026 // FRESNO CA</span>
          <span className="col-span-3 text-[var(--steel)]">CATEGORY ° COLLISION + PAINT</span>
          <span className="col-span-3 text-right">
            <span className="text-[var(--hazard)]">★</span> 4.9 / 27 REVIEWS
          </span>
        </div>

        {/* Macro-typography hero */}
        <div className="col-span-12 grid grid-cols-12 gap-4 pt-10 pb-12">
          <div className="col-span-12 lg:col-span-8">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              [ N. Sierra Vista Ave / Fresno / since the lot was orange grove ]
            </p>
            <h1
              className="mt-4 font-[var(--font-display)] uppercase leading-[0.85] tracking-[-0.04em] text-[var(--ink)]"
              style={{ fontSize: "clamp(3.5rem, 11vw, 11rem)" }}
            >
              The most
              <br />
              reasonable<span className="text-[var(--hazard)]">.</span>
              <br />
              Estimate in
              <br />
              Fresno<span className="text-[var(--hazard)]">_</span>
            </h1>
            <p className="mt-8 max-w-[52ch] font-[var(--font-body)] text-[18px] leading-[1.55] text-[var(--ink-2)]">
              Bobby quotes panel work the way a good shop ought to: he looks at the car, tells
              you the price, and gets it done. Customers compare four estimates and bring the
              keys back here. Same-day on small dents. Honored military discount on every
              ticket.
            </p>
          </div>

          {/* Bento sidebar — trust signals */}
          <aside className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-px bg-[var(--ink)]">
            <div className="col-span-2 bg-[var(--paper)] p-5">
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                ° Owner-on-floor
              </p>
              <p className="mt-2 font-[var(--font-display)] text-[28px] leading-[1] uppercase">
                Bobby
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                Quotes & paint matching by hand
              </p>
            </div>
            <div className="bg-[var(--paper)] p-5">
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                Yelp
              </p>
              <p className="mt-2 font-[var(--font-display)] text-[44px] leading-[0.9]">
                4.9<span className="text-[var(--hazard)]">★</span>
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                27 reviews / 118 photos
              </p>
            </div>
            <div className="bg-[var(--paper)] p-5">
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                Smallest dent
              </p>
              <p className="mt-2 font-[var(--font-display)] text-[44px] leading-[0.9]">
                30
                <span className="ml-1 font-[var(--font-mono)] text-[14px] tracking-[0.05em]">
                  MIN
                </span>
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                On-the-spot turnaround
              </p>
            </div>
            <div className="col-span-2 bg-[var(--hazard)] p-5 text-[var(--paper)]">
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em]">
                ★ Honored
              </p>
              <p className="mt-1 font-[var(--font-display)] text-[26px] leading-[1] uppercase">
                Military discount
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em]">
                Every ticket. Show ID at quote.
              </p>
            </div>
          </aside>
        </div>

        {/* Hero foot — primary actions + reference numerals */}
        <div className="col-span-12 grid grid-cols-12 gap-4 border-t-2 border-[var(--ink)] pt-5 pb-7">
          <div className="col-span-12 md:col-span-7 flex flex-wrap items-center gap-3">
            <a
              href="tel:+15594537051"
              className="btn-press inline-flex items-center gap-3 border-2 border-[var(--ink)] bg-[var(--ink)] px-5 py-3 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em] text-[var(--paper)]"
            >
              <span className="font-[var(--font-display)] text-[18px]">(559) 453-7051</span>
              <span aria-hidden className="text-[var(--hazard)]">→</span>
            </a>
            <a
              href="#contact"
              className="btn-press inline-flex items-center gap-2 border-2 border-[var(--ink)] bg-[var(--paper)] px-5 py-3 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em] text-[var(--ink)]"
            >
              Free Estimate ↘
            </a>
          </div>
          <div className="col-span-12 md:col-span-5 grid grid-cols-3 gap-4 border-l border-[var(--ink)] pl-5">
            <div>
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                Form
              </p>
              <p className="font-[var(--font-display)] text-[20px] leading-[1]">FORM-100</p>
            </div>
            <div>
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                Coverage
              </p>
              <p className="font-[var(--font-display)] text-[20px] leading-[1]">FRESNO CO.</p>
            </div>
            <div>
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                Hours
              </p>
              <p className="font-[var(--font-display)] text-[20px] leading-[1]">M–F 8/5</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
