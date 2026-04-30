const REVIEWS = [
  {
    quote:
      "I had four estimates lined up from shops all over Fresno. Bobby’s came in the lowest by a long way — and then he honored a Military Discount on top of that. Came back to me the same week, looked factory.",
    person: "Fresno customer",
    context: "Compared 4 collision estimates",
    code: "REV / 27.04",
  },
  {
    quote:
      "Small dent on a daily driver. I pulled up at the shop, Bobby gave me an affordable quote on the spot, and the dent was gone in under thirty minutes. I haven’t had a job done that fast anywhere else.",
    person: "Fresno customer",
    context: "Same-day dent repair",
    code: "REV / 27.11",
  },
  {
    quote:
      "Bobby is professional and easy to work with. He walked me through what was wrong and what the right fix looked like, then quoted both ways. He didn’t push the bigger ticket.",
    person: "Repeat customer",
    context: "Repeat repair work",
    code: "REV / 27.18",
  },
  {
    quote:
      "Yelp says 4.9★ and 27 reviews — but the part you only know after you go is that the same person who quotes you is the person who paints the car. That’s rare in Fresno collision shops.",
    person: "Local referral",
    context: "Repeat-customer referral",
    code: "REV / 27.22",
  },
];

export default function Testimonials() {
  return (
    <section className="border-b-2 border-[var(--ink)] bg-[var(--paper-deep)]">
      <div className="mx-auto max-w-[1400px] px-5 py-24">
        <div className="grid grid-cols-12 gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div className="col-span-12 md:col-span-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              § 04 / Customer Index
            </p>
            <p className="mt-2 font-[var(--font-display)] text-[20px] uppercase">
              [ 4.9 ★ / 27 ]
            </p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="font-[var(--font-display)] uppercase leading-[0.88] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              The lowest <br /> by a long way<span className="text-[var(--hazard)]">.</span>
            </h2>
          </div>
        </div>

        {/* Pull quote — oversized */}
        <figure className="mt-12 grid grid-cols-12 gap-4">
          <blockquote className="col-span-12 md:col-span-10">
            <p
              className="font-[var(--font-display)] uppercase leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: "clamp(1.8rem, 3.4vw, 3rem)" }}
            >
              <span className="text-[var(--hazard)]">“</span>
              {REVIEWS[0].quote}
              <span className="text-[var(--hazard)]">”</span>
            </p>
          </blockquote>
          <figcaption className="col-span-12 md:col-span-2 mt-3 md:mt-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
            <p className="text-[var(--ink)]">{REVIEWS[0].person}</p>
            <p className="mt-1">{REVIEWS[0].context}</p>
            <p className="mt-3 text-[var(--hazard)]">{REVIEWS[0].code}</p>
          </figcaption>
        </figure>

        {/* Smaller cards for remaining */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-[var(--ink)] md:grid-cols-3">
          {REVIEWS.slice(1).map((r) => (
            <article key={r.code} className="bg-[var(--paper-deep)] p-6">
              <header className="flex items-baseline justify-between border-b border-[var(--ink)] pb-2">
                <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--steel)]">
                  {r.code}
                </span>
                <span className="text-[var(--hazard)]">★★★★★</span>
              </header>
              <p className="mt-4 font-[var(--font-body)] text-[15px] leading-[1.55] text-[var(--ink-2)]">
                “{r.quote}”
              </p>
              <p className="mt-4 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--ink)]">
                {r.person} <span className="text-[var(--steel)]">/ {r.context}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
