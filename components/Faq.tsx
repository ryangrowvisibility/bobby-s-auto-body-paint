"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "How long does an estimate take?",
    a: "Bring the car by during shop hours (Mon–Fri, 8 to 5) and Bobby will look at it in person and write the number then and there. Most estimates take ten to fifteen minutes. If you can’t get out, send a clear photo to the shop number and we’ll quote a starting range over the phone.",
  },
  {
    q: "Do you actually honor the military discount?",
    a: "Yes — every job, every time. Active duty, retired, reserve, and guard all qualify. Show ID at the estimate. The discount comes off the ticket, not stacked behind line items, and we’ll tell you the unadjusted number so you see what changed.",
  },
  {
    q: "Will you work directly with my insurance?",
    a: "Yes, for both at-fault and not-at-fault claims. We document the damage, write the supplement when tear-down reveals more, and back the customer when an adjuster wants to short the estimate. You don’t have to sit on hold with the carrier between us — that’s our job.",
  },
  {
    q: "Can you match the original paint exactly?",
    a: "Bobby mixes paint by hand against the factory color code, sprays a test panel, and verifies the match in shop light and daylight before any clear coat goes on. Edges get blended into the existing paint instead of stopping at the panel seam, so the new color disappears into the old.",
  },
  {
    q: "Where are you, and what hours?",
    a: "1229 N Sierra Vista Ave, Fresno, CA 93703. We’re open Monday through Friday, 8 AM to 5 PM. Closed Saturday and Sunday — Bobby actually rests on the weekend so the work on Monday is good work.",
  },
  {
    q: "Do you do small jobs, or only full collision work?",
    a: "Both. We pull small dents on the spot — one customer was in and out in under thirty minutes — and we also do unibody pull-and-measure on cars that took a real hit. There is no minimum ticket.",
  },
  {
    q: "Will the estimate change after the work starts?",
    a: "Only if tear-down reveals damage that couldn’t be seen from the outside. When that happens we document it, show you (or the adjuster) before any added work goes on the ticket, and you sign off on the supplement. Nothing gets added quietly.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      <div className="mx-auto max-w-[1400px] px-5 py-24">
        <div className="grid grid-cols-12 gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div className="col-span-12 md:col-span-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              § 05 / Reference
            </p>
            <p className="mt-2 font-[var(--font-display)] text-[20px] uppercase">
              [ Q & A ]
            </p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="font-[var(--font-display)] uppercase leading-[0.88] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Things people <br /> ask before they call
              <span className="text-[var(--hazard)]">.</span>
            </h2>
          </div>
        </div>

        <ul className="mt-10 border-t border-[var(--ink)]">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.q} className="border-b border-[var(--ink)]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid w-full grid-cols-12 items-center gap-4 px-1 py-6 text-left lift"
                  aria-expanded={isOpen}
                >
                  <span className="col-span-1 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--hazard)]">
                    Q.{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="col-span-9 font-[var(--font-display)] text-[22px] md:text-[26px] uppercase leading-[1.1] tracking-[-0.02em]">
                    {it.q}
                  </span>
                  <span
                    className="col-span-2 justify-self-end font-[var(--font-mono)] text-[14px] tracking-[0.2em] text-[var(--ink)]"
                    aria-hidden
                  >
                    {isOpen ? "[ — ]" : "[ + ]"}
                  </span>
                </button>
                {isOpen && (
                  <div className="grid grid-cols-12 gap-4 pb-7 pl-1 pr-1">
                    <p className="col-span-12 md:col-start-2 md:col-span-9 font-[var(--font-body)] text-[17px] leading-[1.65] text-[var(--ink-2)]">
                      {it.a}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
