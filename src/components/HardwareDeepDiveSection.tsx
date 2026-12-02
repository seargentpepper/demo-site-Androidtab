import { useState } from 'react';
import { TABLETS, TabletId } from '../data/guideData';

interface HardwareDeepDiveSectionProps {
  selectedId: TabletId;
  onSelect: (id: TabletId) => void;
}

export function HardwareDeepDiveSection({
  selectedId,
  onSelect,
}: HardwareDeepDiveSectionProps) {
  const [viewMode, setViewMode] = useState<'all' | TabletId>('all');

  const visibleTablets =
    viewMode === 'all' ? TABLETS : TABLETS.filter((t) => t.id === viewMode);

  const handleFilterClick = (mode: 'all' | TabletId) => {
    setViewMode(mode);
    if (mode !== 'all') {
      onSelect(mode);
    }
  };

  return (
    <section
      id="rendimiento"
      className="bg-[#F7F7F9] text-[#111215] py-20 lg:py-28 border-t border-black/5"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Part 1: Hardware-to-Suite Walkthrough */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#FF6900]">
              04. Hardware aplicado a tu suite · Paso a paso
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111215]">
              Cómo se conecta esta suite con el hardware de cada tablet
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-neutral-600">
              Antes de comparar números, recuerda lo más importante:{' '}
              <strong className="font-semibold text-[#111215]">
                entre el modelo más accesible (~$13,000 MXN) y el más potente (~$16,004 MXN) no hay tanta diferencia de precio —apenas ~$3,000 MXN—, y las tres tablets mueven toda esta suite sin problema.
              </strong>{' '}
              Lo que cambia es qué pieza específica de hardware le saca todavía más jugo a cada programa según tu forma de trabajar:
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar análisis por tablet"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-black/10 bg-white p-1"
          >
            <button
              role="tab"
              aria-selected={viewMode === 'all'}
              type="button"
              onClick={() => handleFilterClick('all')}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'all'
                  ? 'bg-[#111215] text-white'
                  : 'text-neutral-600 hover:text-[#111215]'
              }`}
            >
              Ver las 3
            </button>
            {TABLETS.map((tablet) => (
              <button
                key={tablet.id}
                role="tab"
                aria-selected={viewMode === tablet.id}
                type="button"
                onClick={() => handleFilterClick(tablet.id)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === tablet.id
                    ? 'bg-[#111215] text-white'
                    : 'text-neutral-600 hover:text-[#111215]'
                }`}
              >
                {tablet.name}
              </button>
            ))}
          </div>
        </div>

        {/* Step-by-step cards for each tablet */}
        <div className="mt-10 space-y-6">
          {visibleTablets.map((tablet, idx) => (
            <article
              key={tablet.id}
              className="rounded-2xl border border-black/10 bg-white p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/8 pb-5">
                <div>
                  <p className="text-xs font-semibold text-[#FF6900]">
                    0{viewMode === 'all' ? idx + 1 : TABLETS.findIndex((t) => t.id === tablet.id) + 1}. Cómo exprime la suite
                  </p>
                  <h3 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-[#111215]">
                    {tablet.name}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-[var(--font-mono)] text-lg font-bold text-[#111215] tabular-nums">
                    {tablet.priceDisplay}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {tablet.processor} · {tablet.ram} · {tablet.screenSize} ({tablet.aspectRatio})
                  </p>
                </div>
              </div>

              <div
                className={`mt-6 grid grid-cols-1 gap-6 ${
                  tablet.suitePoints.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
                }`}
              >
                {tablet.suitePoints.map((pt) => (
                  <div key={pt.title}>
                    <h4 className="font-[var(--font-display)] text-base font-bold text-[#111215]">
                      {pt.title}
                    </h4>
                    <p className="mt-2 text-[14.5px] leading-[1.68] text-neutral-700">
                      {pt.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Visual Verdict in Real Numbers */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#FF6900]">
              05. Calificación técnica por escenario
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111215]">
              Resumen visual: el veredicto en cifras reales
            </h3>
          </div>

          {/* Interactive Score Bars Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TABLETS.map((tablet) => {
              const highlighted = tablet.id === selectedId;
              return (
                <div
                  key={tablet.id}
                  onClick={() => onSelect(tablet.id)}
                  className={`cursor-pointer rounded-2xl border p-6 transition-colors duration-150 ${
                    highlighted
                      ? 'border-[#111215] bg-[#111215] text-white'
                      : 'border-black/10 bg-white text-[#111215] hover:border-black/25'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          highlighted ? 'text-[#FF8A3D]' : 'text-[#FF6900]'
                        }`}
                      >
                        {tablet.rank} · {tablet.rankSubtitle}
                      </p>
                      <h4 className="mt-1 font-[var(--font-display)] text-xl font-bold">
                        {tablet.name}
                      </h4>
                    </div>
                    <p className="font-[var(--font-mono)] text-2xl font-bold tabular-nums">
                      {tablet.scores.global.toFixed(1)}
                      <span className="text-xs font-normal opacity-65"> / 10</span>
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 text-xs">
                    {[
                      {
                        label: 'Apps pesadas (Drift, ArtCraft, PDFCraft)',
                        val: tablet.scores.heavyApps,
                      },
                      {
                        label: 'Espacio en pantalla y ventanas flotantes',
                        val: tablet.scores.multitasking,
                      },
                      {
                        label: 'Presentar Slides en proyector (sin laptop)',
                        val: tablet.scores.projector,
                      },
                    ].map((metric) => (
                      <div key={metric.label}>
                        <div className="flex items-center justify-between gap-2">
                          <span className={highlighted ? 'text-neutral-300' : 'text-neutral-600'}>
                            {metric.label}
                          </span>
                          <span className="font-[var(--font-mono)] font-semibold tabular-nums">
                            {metric.val.toFixed(1)} / 10
                          </span>
                        </div>
                        <div
                          className={`mt-1.5 h-2 w-full overflow-hidden rounded-full ${
                            highlighted ? 'bg-white/10' : 'bg-black/8'
                          }`}
                        >
                          <div
                            className="h-full rounded-full bg-[#FF6900]"
                            style={{ width: `${metric.val * 10}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Verdict Table */}
          <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 bg-[#F7F7F9] text-xs font-semibold text-neutral-600">
                  <th className="px-5 py-4">Ranking y modelo</th>
                  <th className="px-5 py-4">Fluidez en apps pesadas (Drift, ArtCraft, PDFCraft)</th>
                  <th className="px-5 py-4">Espacio en pantalla y ventanas flotantes</th>
                  <th className="px-5 py-4">Presentar Slides en proyector (sin laptop)</th>
                  <th className="px-5 py-4 text-right">Global</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {TABLETS.map((tablet) => (
                  <tr key={tablet.id} className="hover:bg-[#F7F7F9]/70">
                    <td className="px-5 py-4 align-top">
                      <div className="text-xs font-semibold text-[#FF6900]">{tablet.rank}</div>
                      <div className="mt-0.5 font-bold text-[#111215]">{tablet.name}</div>
                      <div className="text-xs text-neutral-500">{tablet.rankSubtitle}</div>
                    </td>
                    <td className="px-5 py-4 align-top text-neutral-700">
                      <span className="font-[var(--font-mono)] font-semibold text-[#111215] tabular-nums">
                        {tablet.scores.heavyApps.toFixed(1)} / 10
                      </span>{' '}
                      — {tablet.scores.heavyAppsNote}
                    </td>
                    <td className="px-5 py-4 align-top text-neutral-700">
                      <span className="font-[var(--font-mono)] font-semibold text-[#111215] tabular-nums">
                        {tablet.scores.multitasking.toFixed(1)} / 10
                      </span>{' '}
                      — {tablet.scores.multitaskingNote}
                    </td>
                    <td className="px-5 py-4 align-top text-neutral-700">
                      <span className="font-[var(--font-mono)] font-semibold text-[#111215] tabular-nums">
                        {tablet.scores.projector.toFixed(1)} / 10
                      </span>{' '}
                      — {tablet.scores.projectorNote}
                    </td>
                    <td className="px-5 py-4 align-top text-right font-[var(--font-mono)] text-base font-bold text-[#111215] tabular-nums whitespace-nowrap">
                      {tablet.scores.global.toFixed(1)} / 10
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Projector Note */}
          <div className="mt-6 rounded-2xl border border-black/10 bg-white p-6 sm:p-7">
            <h4 className="font-[var(--font-display)] text-base font-bold text-[#111215]">
              Nota clave si presentas diapositivas sin laptop
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 text-[14.5px] leading-[1.65] text-neutral-700">
              <p>
                <strong className="font-semibold text-[#111215]">
                  Si buscas equilibrio total (tablet en las manos + proyector):
                </strong>{' '}
                La <strong className="font-semibold text-[#111215]">OnePlus Pad 4</strong> sigue siendo la #1 porque te da la mayor potencia, la mejor pantalla para leer y escribir y salida de video confiable.
              </p>
              <p>
                <strong className="font-semibold text-[#111215]">
                  Si el 80% de tu uso fuera conectada a un proyector como sustituto de PC:
                </strong>{' '}
                El <strong className="font-semibold text-[#111215]">PC Mode</strong> de la{' '}
                <strong className="font-semibold text-[#111215]">Lenovo Yoga Tab Plus</strong> se siente más cercano a una laptop tradicional en pantalla externa, a cambio de un procesador menos rápido y algo menos de altura en mano.
              </p>
            </div>
          </div>
        </div>

        {/* Part 3: Longevity Horizon (5 to 8 years) */}
        <div className="mt-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#FF6900]">
              06. Inversión a mediano plazo · Horizonte 2031–2034
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111215]">
              ¿Cuántos años te va a durar sin sentirse vieja?
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-neutral-600">
              Cuando compras una tablet pensando a futuro, lo que realmente importa es cuánto tiempo pasará antes de que se vuelva tecnología <em>legacy</em> —es decir, ese momento incómodo en que las aplicaciones del futuro (como editores de video más exigentes o herramientas con inteligencia artificial funcionando directo en el equipo) empiezan a trabarse porque el chip ya no da el ancho.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TABLETS.map((tablet) => (
              <article
                key={tablet.id}
                className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                    <span className="font-medium text-[#111215]">{tablet.processor}</span>
                    <span className="font-[var(--font-mono)] font-semibold text-[#FF6900] tabular-nums">
                      {tablet.longevity.until}
                    </span>
                  </div>
                  <h4 className="mt-2 font-[var(--font-display)] text-xl font-bold text-[#111215]">
                    {tablet.name}
                  </h4>
                  <p className="mt-1 font-[var(--font-mono)] text-sm font-semibold text-neutral-800 tabular-nums">
                    {tablet.longevity.years}
                  </p>

                  {/* Timeline bar */}
                  <div className="mt-4">
                    <div className="flex justify-between font-[var(--font-mono)] text-[11px] text-neutral-400 tabular-nums">
                      <span>2026</span>
                      <span>2030</span>
                      <span>2034</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/8">
                      <div
                        className="h-full rounded-full bg-[#111215]"
                        style={{ width: `${tablet.longevity.barPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 text-[14.5px] leading-[1.65] text-neutral-700">
                    <div>
                      <p className="text-xs font-semibold text-[#111215]">
                        {tablet.id === 'yoga' ? 'Por qué dura un poco menos' : 'Por qué dura tanto'}
                      </p>
                      <p className="mt-1">{tablet.longevity.whyItLasts}</p>
                    </div>
                    <div className="h-px bg-black/8" />
                    <div>
                      <p className="text-xs font-semibold text-[#111215]">
                        Cuándo empezará a quedarse atrás
                      </p>
                      <p className="mt-1">{tablet.longevity.whenItAges}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
