export default function StarStrip() {
  return (
    <section className="border-b-2 border-[var(--ink)] bg-[var(--paper-deep)]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 items-center gap-px px-5 py-7">
        <div className="col-span-12 md:col-span-5">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
            ° Customer Index
          </p>
          <p className="mt-1 font-[var(--font-display)] text-[44px] leading-[0.95] uppercase">
            <span className="text-[var(--hazard)]">★★★★★</span>
            <span className="ml-3 align-middle text-[18px] tracking-[0.06em]">/ 4.9 OF 5</span>
          </p>
        </div>
        <div className="col-span-12 md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--ink)]">
          {[
            ["27", "YELP REVIEWS"],
            ["118", "WORK PHOTOS"],
            ["4 of 4", "ESTIMATES BEAT"],
            ["0", "BAD WEEKENDS"],
          ].map(([num, label]) => (
            <div key={label} className="bg-[var(--paper-deep)] p-4">
              <p className="font-[var(--font-display)] text-[28px] leading-[1] uppercase">
                {num}
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--steel)]">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
