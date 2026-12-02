import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { TABLETS, TabletId } from '../data/guideData';

interface DecisionSectionProps {
  selectedId: TabletId;
  onSelect: (id: TabletId) => void;
}

const PRIORITY_OPTIONS: { id: TabletId; label: string }[] = [
  { id: 'pad4', label: 'Máxima potencia y 7–8 años' },
  { id: 'pad3', label: 'Ahorrar ~$2,000 con lápiz incluido' },
  { id: 'yoga', label: 'Caja completa + Proyector PC Mode' },
];

export function DecisionSection({ selectedId, onSelect }: DecisionSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        id="decidir"
        className="bg-[#0A0A0C] text-[#F5F5F7] py-20 lg:py-28 border-t border-white/10"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#FF8A3D]">
              09. Conclusión práctica
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Guía rápida para decidir sin miedo
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-neutral-300">
              No hay una respuesta única —y recuerda que las tres corren toda la suite libre con una diferencia de precio de apenas{' '}
              <strong className="font-semibold text-white tabular-nums">~$3,000 MXN</strong> entre extremos—; la mejor compra depende de tu prioridad:
            </p>
          </div>

          {/* Interactive Priority Selector */}
          <div className="mt-8">
            <p className="mb-3 text-xs font-medium text-neutral-400">
              ¿Cuál es tu prioridad principal? Selecciónala para resaltar tu opción ideal:
            </p>
            <div
              role="tablist"
              aria-label="Seleccionar prioridad de compra"
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1.5"
            >
              {PRIORITY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  role="tab"
                  aria-selected={selectedId === opt.id}
                  type="button"
                  onClick={() => onSelect(opt.id)}
                  className={`rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6900] ${
                    selectedId === opt.id
                      ? 'bg-[#FF6900] text-white'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Complete Decision Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TABLETS.map((tablet) => {
              const isRecommended = tablet.id === selectedId;
              return (
                <article
                  key={tablet.id}
                  onClick={() => onSelect(tablet.id)}
                  className={`cursor-pointer flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 ${
                    isRecommended
                      ? 'border-[#FF6900] bg-[#16161C]'
                      : 'border-white/10 bg-[#121216] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          isRecommended ? 'text-[#FF8A3D]' : 'text-neutral-400'
                        }`}
                      >
                        {isRecommended ? 'Recomendada para tu prioridad' : tablet.rank}
                      </span>
                      <span className="font-[var(--font-mono)] text-neutral-300 tabular-nums">
                        {tablet.priceShort} MXN
                      </span>
                    </div>

                    <h3 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-white">
                      {tablet.name}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-400">{tablet.decisionProfile}</p>

                    <div className="my-5 h-px bg-white/10" />

                    <p className="text-[14.5px] leading-[1.68] text-neutral-200">
                      {tablet.decisionSummary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-neutral-400">
                    <span className="font-[var(--font-mono)] tabular-nums">
                      {tablet.longevity.years}
                    </span>
                    <span className="font-[var(--font-mono)] text-white tabular-nums">
                      {tablet.scores.global.toFixed(1)} / 10
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Closing Manifesto & Share Action */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#121216] p-7 sm:p-9 lg:flex-row lg:items-center">
            <p className="max-w-3xl text-base sm:text-lg font-medium leading-relaxed text-white">
              Cualquiera de las tres que elijas te da potencia real, años de vida útil, batería a la altura de tu MacBook M1 y una suite libre que trabaja para ti —sin pagar de más solo por el logotipo en la parte trasera.
            </p>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#FF6900] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E65E00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6900]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Enlace copiado
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Copiar enlace para compartir
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0C] py-10 text-xs text-neutral-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-[var(--font-display)] text-sm font-bold text-white">
              Guía Tablet Pro
            </p>
            <p className="mt-1 text-neutral-500">
              Precios de referencia en el mercado mexicano (MXN) · Sujetos a cambios por tienda o temporada.
            </p>
          </div>
          <nav aria-label="Navegación de pie de página" className="flex flex-wrap gap-6">
            <a href="#modelos" className="hover:text-white transition-colors">
              Modelos
            </a>
            <a href="#suite" className="hover:text-white transition-colors">
              Suite Libre
            </a>
            <a href="#rendimiento" className="hover:text-white transition-colors">
              Rendimiento
            </a>
            <a href="#ecosistema" className="hover:text-white transition-colors">
              Ecosistema M1
            </a>
            <a href="#bateria" className="hover:text-white transition-colors">
              Batería
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
