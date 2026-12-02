import { ArrowDownRight } from 'lucide-react';
import { TABLETS, TabletId } from '../data/guideData';
import { HardwareVisualStage } from './HardwareVisualStage';
import { LightboxImage } from './ImageLightbox';

interface HeroSectionProps {
  selectedId: TabletId;
  onSelect: (id: TabletId) => void;
  onZoomImage: (img: LightboxImage) => void;
}

export function HeroSection({ selectedId, onSelect, onZoomImage }: HeroSectionProps) {
  const activeTablet = TABLETS.find((t) => t.id === selectedId) ?? TABLETS[0];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0A0A0C] text-[#F5F5F7] pt-14 pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Main Hero Split: items-stretch for balanced 2-column height */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Headline, Manifesto & Primary Action */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#FF8A3D] tracking-wide">
                Comparativa técnica 2026 · Mercado mexicano (MXN) · Ecosistema ARM + MacBook M1
              </p>

              <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white">
                No necesitas pagar el “impuesto de la manzana” para tener una tablet profesional que te dure años
              </h1>

              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.68] text-neutral-300">
                <p>
                  Si estás buscando una tablet seria para trabajar, estudiar, dibujar o editar sin cambiar de equipo cada dos años, es completamente normal que tu primer instinto sea pensar en un{' '}
                  <strong className="font-semibold text-white">iPad Pro</strong>. Apple es buenísimo vendiendo una idea:{' '}
                  <em className="text-neutral-200">
                    “cómprate la mía porque todo funciona suave, se conecta solo con tu computadora y te va a durar muchísimo”
                  </em>
                  .
                </p>
                <p>
                  Y tienen razón en algo: eso es exactamente lo que cualquiera quiere. Nadie quiere pelearse con cables, pantallas lentas o archivos perdidos.
                </p>
                <p>
                  La buena noticia que casi nadie te cuenta es que{' '}
                  <strong className="font-semibold text-white">eso que te gusta de Apple ya existe fuera de Apple</strong>, cuesta bastante menos, no te encierra en una sola marca ni te obliga a pagar suscripciones mensuales hasta por guardar tus archivos. Si ya tienes una{' '}
                  <strong className="font-semibold text-white">MacBook M1</strong> (o estás pensando en armar un equipo portátil serio), puedes combinarla con una tablet Android de gama alta y lograr una experiencia igual de fluida —y en varias cosas, superior— usando herramientas gratuitas y de código abierto.
                </p>
              </div>
            </div>

            {/* Interactive Model Switcher + Primary CTA */}
            <div className="mt-8 space-y-5">
              <div>
                <p className="mb-2.5 text-xs font-medium text-neutral-400">
                  Explora los 3 finalistas en pantalla:
                </p>
                <div
                  role="tablist"
                  aria-label="Seleccionar tablet destacada"
                  className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1.5"
                >
                  {TABLETS.map((tablet) => {
                    const isSelected = tablet.id === selectedId;
                    return (
                      <button
                        key={tablet.id}
                        role="tab"
                        aria-selected={isSelected}
                        type="button"
                        onClick={() => onSelect(tablet.id)}
                        className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6900] ${
                          isSelected
                            ? 'bg-white text-[#0A0A0C] shadow-sm'
                            : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {tablet.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <a
                  href="#modelos"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#FF6900] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E65E00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6900]"
                >
                  Comparar los 3 finalistas
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#suite"
                  className="text-sm font-medium text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white whitespace-nowrap shrink-0"
                >
                  Ver suite libre de programas
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Hardware Showcase Stage */}
          <div className="lg:col-span-6">
            <HardwareVisualStage tablet={activeTablet} onZoomImage={onZoomImage} />
          </div>
        </div>

        {/* Full-Width 4-Column Flagship Highlight Strip below Hero Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:grid-cols-4">
          <div>
            <p className="font-[var(--font-mono)] text-xl sm:text-2xl font-semibold text-white tabular-nums">
              ~$13k – $16k
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Rango MXN de gama alta real · apenas ~$3,000 pesos entre extremos
            </p>
          </div>
          <div>
            <p className="font-[var(--font-mono)] text-xl sm:text-2xl font-semibold text-white tabular-nums">
              144 Hz LTPS
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Resolución 3K a 3.4K sin estelas ni tirones al dibujar o leer
            </p>
          </div>
          <div>
            <p className="font-[var(--font-mono)] text-xl sm:text-2xl font-semibold text-white tabular-nums">
              5 a 8 años
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Vigencia real con procesadores Snapdragon de gama alta (hasta 2034)
            </p>
          </div>
          <div>
            <p className="font-[var(--font-mono)] text-xl sm:text-2xl font-semibold text-white tabular-nums">
              $0 / mes
            </p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Suite libre completa y nube privada directa con tu MacBook M1
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
