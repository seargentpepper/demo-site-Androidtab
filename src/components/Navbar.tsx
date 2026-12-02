export function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-[var(--font-display)] text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6900]"
        >
          Guía Tablet Pro
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          <a
            href="#modelos"
            className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6900]"
          >
            Modelos
          </a>
          <a
            href="#suite"
            className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6900]"
          >
            Suite Libre
          </a>
          <a
            href="#rendimiento"
            className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6900]"
          >
            Rendimiento
          </a>
          <a
            href="#ecosistema"
            className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6900]"
          >
            Ecosistema M1
          </a>
          <a
            href="#bateria"
            className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6900]"
          >
            Batería
          </a>
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center shrink-0">
          <a
            href="#decidir"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#FF6900] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E65E00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6900]"
          >
            Elegir mi tablet
          </a>
        </div>
      </div>
    </header>
  );
}
