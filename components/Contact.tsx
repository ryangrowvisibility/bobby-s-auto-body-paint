export default function Contact() {
  return (
    <section id="contact" className="border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      <div className="mx-auto max-w-[1400px] px-5 py-24">
        <div className="grid grid-cols-12 gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div className="col-span-12 md:col-span-3">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              § 06 / Contact
            </p>
            <p className="mt-2 font-[var(--font-display)] text-[20px] uppercase">
              [ End of Form ]
            </p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="font-[var(--font-display)] uppercase leading-[0.88] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Pick up the
              <br />phone<span className="text-[var(--hazard)]">.</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-px bg-[var(--ink)]">
          {/* Phone card — oversized */}
          <div className="col-span-12 lg:col-span-7 bg-[var(--paper)] p-8 lg:p-12">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--steel)]">
              ° Quickest channel — Bobby answers most calls himself
            </p>
            <a
              href="tel:+15594537051"
              className="lift mt-3 block font-[var(--font-display)] uppercase leading-[0.85] tracking-[-0.04em] text-[var(--ink)] hover:text-[var(--hazard)]"
              style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}
            >
              (559)
              <br />
              453-7051
            </a>
            <div className="mt-6 grid grid-cols-2 gap-px bg-[var(--ink)]">
              <a
                href="tel:+15594537051"
                className="btn-press bg-[var(--ink)] p-4 text-center font-[var(--font-mono)] text-[12px] uppercase tracking-[0.2em] text-[var(--paper)]"
              >
                CALL → +1 (559) 453-7051
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bobby's%20Auto%20Body%20%26%20Paint&query_place_id=ChIJO6FFbYhelIARthsECSZOx5o"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press bg-[var(--paper-deep)] p-4 text-center font-[var(--font-mono)] text-[12px] uppercase tracking-[0.2em] text-[var(--ink)]"
              >
                GET DIRECTIONS ↗
              </a>
            </div>
          </div>

          {/* Detail panel */}
          <aside className="col-span-12 lg:col-span-5 bg-[var(--paper-deep)] p-8 lg:p-10 grid grid-cols-1 gap-6 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em] text-[var(--ink-2)]">
            <div>
              <p className="text-[10px] text-[var(--steel)]">Address</p>
              <p className="mt-1 font-[var(--font-display)] text-[18px] tracking-[-0.01em]">
                1229 N Sierra Vista Ave
              </p>
              <p className="text-[12px] tracking-[0.18em] text-[var(--ink-2)]">
                Fresno, CA 93703
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[var(--steel)]">Hours</p>
              <p className="mt-1 font-[var(--font-display)] text-[18px] tracking-[-0.01em]">
                Mon — Fri / 8 AM — 5 PM
              </p>
              <p className="text-[12px] tracking-[0.18em] text-[var(--steel)]">
                Closed Sat & Sun
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[var(--steel)]">Owner</p>
              <p className="mt-1 font-[var(--font-display)] text-[18px] tracking-[-0.01em]">
                Bobby
              </p>
              <p className="text-[12px] tracking-[0.18em] text-[var(--steel)]">
                On the floor / writes the estimate
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[var(--steel)]">Service Area</p>
              <p className="mt-1 font-[var(--font-display)] text-[18px] tracking-[-0.01em]">
                Fresno County & surrounding
              </p>
            </div>
            <div className="border-t border-[var(--ink)] pt-4">
              <p className="text-[10px] text-[var(--hazard)]">★ Honored every ticket</p>
              <p className="mt-1 font-[var(--font-display)] text-[18px] tracking-[-0.01em]">
                Military discount
              </p>
              <p className="text-[12px] tracking-[0.18em] text-[var(--steel)]">
                Active / Retired / Reserve / Guard
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
