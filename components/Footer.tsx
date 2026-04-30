export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)]">
      <div className="h-3 stripes" aria-hidden />
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-px bg-[var(--paper)]/15 px-5 py-8">
        <div className="col-span-12 md:col-span-5 bg-[var(--ink)] pr-4">
          <p
            className="font-[var(--font-display)] uppercase leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.6rem)" }}
          >
            Bobby&apos;s Auto Body & Paint<span className="text-[var(--hazard)]">®</span>
          </p>
          <p className="mt-3 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
            Fresno’s most reasonable estimate, done fast. <br />
            4.9★ across 27 Yelp reviews.
          </p>
        </div>
        <div className="col-span-6 md:col-span-3 bg-[var(--ink)] pl-4 md:pl-8">
          <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
            INDEX
          </p>
          <ul className="mt-3 space-y-2 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em]">
            <li><a href="#work" className="hover:text-[var(--hazard)]">[ Work ]</a></li>
            <li><a href="#process" className="hover:text-[var(--hazard)]">[ Process ]</a></li>
            <li><a href="#voice" className="hover:text-[var(--hazard)]">[ Standards ]</a></li>
            <li><a href="#faq" className="hover:text-[var(--hazard)]">[ FAQ ]</a></li>
            <li><a href="#contact" className="hover:text-[var(--hazard)]">[ Contact ]</a></li>
          </ul>
        </div>
        <div className="col-span-6 md:col-span-2 bg-[var(--ink)] pl-4">
          <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
            CHANNEL
          </p>
          <ul className="mt-3 space-y-2 font-[var(--font-mono)] text-[12px] uppercase tracking-[0.18em]">
            <li>
              <a href="tel:+15594537051" className="hover:text-[var(--hazard)]">
                (559) 453-7051
              </a>
            </li>
            <li>
              <a
                className="hover:text-[var(--hazard)]"
                href="https://www.facebook.com/BobbysAutoBodyPaint/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook ↗
              </a>
            </li>
            <li>
              <a
                className="hover:text-[var(--hazard)]"
                href="https://www.yelp.com/biz/bobbys-auto-body-and-paint-fresno"
                target="_blank"
                rel="noopener noreferrer"
              >
                Yelp ↗
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-12 md:col-span-2 bg-[var(--ink)] pl-4">
          <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
            ° UNIT
          </p>
          <p className="mt-3 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[var(--paper)]/80">
            UNIT D-01<br />
            REV 2.6 / 2026<br />
            FILED FRESNO CO.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--paper)]/30">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--paper)]/60">
          <span>© {new Date().getFullYear()} Bobby&apos;s Auto Body & Paint</span>
          <span aria-hidden>///</span>
          <span>1229 N Sierra Vista Ave, Fresno, CA 93703</span>
        </div>
      </div>
    </footer>
  );
}
