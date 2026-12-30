function Footer() {
  return (
    <footer className="relative z-10 grid border-t border-white/10 md:grid-cols-[auto_1fr_auto]">
      <div className="flex items-center border-r border-white/10 px-8 py-5 font-display text-2xl tracking-[0.08em] text-[var(--color-acid)]">
        NS.
      </div>
      <div className="border-r border-white/10 px-8 py-5 text-[0.58rem] uppercase tracking-[0.28em] text-white/35">
        Copyright 2026 Nitin Singh . All rights reserved
      </div>
      <a
        href="#hero"
        className="px-8 py-5 text-[0.58rem] uppercase tracking-[0.28em] text-white/45 transition hover:text-[var(--color-acid)]"
      >
        Back to top
      </a>
    </footer>
  );
}

export default Footer;
