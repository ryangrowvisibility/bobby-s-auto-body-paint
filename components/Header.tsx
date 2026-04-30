export default function Header() {
  return (
    <header className="relative z-10 border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 items-center gap-px px-5 py-3 text-[11px] font-[var(--font-mono)] uppercase tracking-[0.16em]">
        <div className="col-span-3 flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-[var(--hazard)] blink" aria-hidden />
          <span>Unit / D-01</span>
          <span className="text-[var(--steel)]">// REV 2.6</span>
        </div>
        <nav className="col-span-6 flex items-center justify-center gap-6 text-[var(--ink)]">
          <a className="hover:text-[var(--hazard)]" href="#work">[ Work ]</a>
          <a className="hover:text-[var(--hazard)]" href="#process">[ Process ]</a>
          <a className="hover:text-[var(--hazard)]" href="#voice">[ Standards ]</a>
          <a className="hover:text-[var(--hazard)]" href="#faq">[ FAQ ]</a>
          <a className="hover:text-[var(--hazard)]" href="#contact">[ Contact ]</a>
        </nav>
        <div className="col-span-3 flex items-center justify-end gap-2">
          <span className="text-[var(--steel)]">FRESNO ° CA</span>
          <span aria-hidden>///</span>
          <a href="tel:+15594537051" className="font-bold text-[var(--ink)] hover:text-[var(--hazard)]">
            (559) 453-7051
          </a>
        </div>
      </div>
    </header>
  );
}
