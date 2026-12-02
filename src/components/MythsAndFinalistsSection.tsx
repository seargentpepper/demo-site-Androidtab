import { useState } from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import {
  ALIEXPRESS_ACCESSORIES_TIP,
  MYTHS,
  TABLETS,
  TabletId,
} from '../data/guideData';
import { LightboxImage } from './ImageLightbox';

interface MythsAndFinalistsSectionProps {
  selectedId: TabletId;
  onSelect: (id: TabletId) => void;
  onZoomImage: (img: LightboxImage) => void;
}

export function MythsAndFinalistsSection({
  selectedId,
  onSelect,
  onZoomImage,
}: MythsAndFinalistsSectionProps) {
  const [refreshDemoSlow, setRefreshDemoSlow] = useState(false);

  return (
    <>
      {/* SECTION 1: Myths vs Reality — Gallery Light Surface */}
      <section className="bg-[#F7F7F9] text-[#111215] py-20 lg:py-24 border-b border-black/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#FF6900]">
              01. Antes de ver modelos y precios
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111215]">
              Lo que te vendieron vs. la realidad
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Vale la pena aclarar tres mitos muy comunes cuando uno viene tentado por la fama del iPad:
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {MYTHS.map((item, idx) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white p-7"
              >
                <div>
                  <p className="font-[var(--font-mono)] text-xs text-neutral-400 tabular-nums">
                    Mito 0{idx + 1}
                  </p>
                  <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold leading-snug text-neutral-700 italic">
                    {item.myth}
                  </h3>
                  <div className="my-4 h-px w-full bg-black/8" />
                  <p className="text-[15px] leading-[1.65] text-neutral-700">
                    <strong className="font-bold text-[#FF6900]">{item.verdict}</strong>{' '}
                    {item.reality}
                  </p>
                </div>
                <p className="mt-6 text-xs font-medium text-neutral-500">
                  {item.tools}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: The 3 Finalists Head-to-Head — Clean White Gallery */}
      <section id="modelos" className="bg-white text-[#111215] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#FF6900]">
                02. Comparativa de hardware · Precios en MXN
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111215]">
                Los 3 finalistas frente a frente: precios de referencia y qué incluye cada uno
              </h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-600">
                Tomando <strong className="font-semibold text-[#111215]">precios de referencia en el mercado mexicano (MXN)</strong> —los cuales pueden variar ligeramente según la tienda, el distribuidor o la temporada—, estos son los tres equipos que compiten en serio para uso semiprofesional:
              </p>
            </div>
            <p className="text-sm text-neutral-500 lg:max-w-xs lg:text-right">
              Haz clic en cualquier modelo para destacarlo en toda la comparativa.
            </p>
          </div>

          {/* 3 Flagship Product Cards with Real Product Photography */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TABLETS.map((tablet) => {
              const isSelected = tablet.id === selectedId;
              return (
                <article
                  key={tablet.id}
                  onClick={() => onSelect(tablet.id)}
                  className={`group cursor-pointer flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                    isSelected
                      ? 'border-[#111215] bg-[#111215] text-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]'
                      : 'border-black/10 bg-[#F7F7F9] text-[#111215] hover:border-black/25'
                  }`}
                >
                  <div>
                    {/* Product Photography Pedestal */}
                    <div className="relative mb-5 flex h-52 w-full items-center justify-center rounded-xl bg-white p-4 overflow-hidden">
                      <img
                        src={tablet.imageSrc}
                        alt={tablet.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onZoomImage({
                            src: tablet.imageSrc,
                            alt: tablet.imageAlt,
                            caption: `${tablet.name} · ${tablet.priceDisplay} · ${tablet.condition}`,
                          });
                        }}
                        aria-label={`Ampliar foto de ${tablet.name}`}
                        className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0C]/80 text-white transition-colors hover:bg-[#FF6900] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                      >
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-semibold ${
                          isSelected ? 'text-[#FF8A3D]' : 'text-[#FF6900]'
                        }`}
                      >
                        {tablet.rank} · {tablet.rankSubtitle}
                      </span>
                      <span
                        className={`font-[var(--font-mono)] tabular-nums ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                      >
                        {tablet.scores.global.toFixed(1)} / 10
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-[var(--font-display)] text-2xl font-bold tracking-tight">
                      {tablet.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs ${
                        isSelected ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      {tablet.condition}
                    </p>

                    <div className="mt-4">
                      <p className="font-[var(--font-mono)] text-2xl font-bold tabular-nums">
                        {tablet.priceShort}{' '}
                        <span className="text-sm font-normal opacity-75">MXN</span>
                      </p>
                      {tablet.priceSecondary && (
                        <p
                          className={`mt-1 text-xs ${
                            isSelected ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          {tablet.priceSecondary}
                        </p>
                      )}
                    </div>

                    <div
                      className={`my-5 h-px w-full ${
                        isSelected ? 'bg-white/10' : 'bg-black/8'
                      }`}
                    />

                    <dl className="space-y-3 text-sm">
                      <div>
                        <dt
                          className={`text-xs ${
                            isSelected ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          Pantalla
                        </dt>
                        <dd className="mt-0.5 font-medium">
                          {tablet.screenSize} {tablet.resolution} · {tablet.refreshRate}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className={`text-xs ${
                            isSelected ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          Procesador y RAM
                        </dt>
                        <dd className="mt-0.5 font-medium">
                          {tablet.processor} · {tablet.ram}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className={`text-xs ${
                            isSelected ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          En la caja
                        </dt>
                        <dd
                          className={`mt-0.5 text-[13.5px] leading-snug ${
                            isSelected ? 'text-neutral-200' : 'text-neutral-700'
                          }`}
                        >
                          {tablet.accessories}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <p
                    className={`mt-6 text-xs font-semibold ${
                      isSelected ? 'text-[#FF8A3D]' : 'text-neutral-600 group-hover:text-[#111215]'
                    }`}
                  >
                    {isSelected ? 'Seleccionada en vista interactiva' : 'Seleccionar para inspeccionar'}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Complete Detailed Spec Table */}
          <div className="mt-12 overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 bg-[#F7F7F9] text-xs font-semibold text-neutral-600">
                  <th className="px-5 py-4">Modelo y condición</th>
                  <th className="px-5 py-4">Precio de referencia</th>
                  <th className="px-5 py-4">Pantalla y fluidez visual</th>
                  <th className="px-5 py-4">Cerebro (Procesador y RAM)</th>
                  <th className="px-5 py-4">Proyector / monitor</th>
                  <th className="px-5 py-4">Accesorios en la caja</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {TABLETS.map((tablet) => {
                  const active = tablet.id === selectedId;
                  return (
                    <tr
                      key={tablet.id}
                      onClick={() => onSelect(tablet.id)}
                      className={`cursor-pointer transition-colors duration-150 ${
                        active ? 'bg-[#FF6900]/[0.05]' : 'hover:bg-[#F7F7F9]'
                      }`}
                    >
                      <td className="px-5 py-4 align-top">
                        <div className="font-semibold text-[#111215]">{tablet.name}</div>
                        <div className="mt-0.5 text-xs text-neutral-500">{tablet.condition}</div>
                      </td>
                      <td className="px-5 py-4 align-top font-[var(--font-mono)] font-semibold text-[#111215] tabular-nums">
                        {tablet.id === 'yoga' ? (
                          <div className="space-y-1">
                            <div>
                              ~$13,000 MXN{' '}
                              <span className="block font-[var(--font-sans)] text-[11px] font-normal text-neutral-500">
                                distribuidores terceros
                              </span>
                            </div>
                            <div>
                              ~$16,118 MXN{' '}
                              <span className="block font-[var(--font-sans)] text-[11px] font-normal text-neutral-500">
                                tienda oficial Lenovo
                              </span>
                            </div>
                          </div>
                        ) : (
                          tablet.priceDisplay
                        )}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="font-medium text-[#111215] tabular-nums">
                          {tablet.screenSize} {tablet.resolution} a <strong>{tablet.refreshRate}</strong>
                        </div>
                        <div className="mt-0.5 text-xs text-neutral-600">{tablet.screenDetail}</div>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="font-semibold text-[#111215]">{tablet.processor}</div>
                        <div className="mt-0.5 font-[var(--font-mono)] text-xs text-neutral-600 tabular-nums">
                          + {tablet.ram}
                        </div>
                      </td>
                      <td className="px-5 py-4 align-top text-neutral-700">
                        {tablet.displayPort}
                      </td>
                      <td className="px-5 py-4 align-top text-neutral-700">
                        {tablet.accessories}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Two Key Market Notes: Lenovo Pricing + AliExpress Accessories Tip */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-black/10 bg-[#F7F7F9] p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#FF6900]">Aclaración de mercado</p>
              <h3 className="mt-1.5 font-[var(--font-display)] text-base font-bold text-[#111215]">
                Nota sobre el precio de la Lenovo Yoga Tab Plus
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-neutral-700">
                Aunque llegues a ver este modelo anunciado en distintos precios dentro de un rango de{' '}
                <strong className="font-semibold text-[#111215] tabular-nums">$13,000 a $16,500 MXN</strong>, todos corresponden exactamente al mismo equipo físico (pantalla de 12.7&quot;, 16 GB de RAM y 256 GB de almacenamiento). La diferencia está en quién lo vende: suele rondar los{' '}
                <strong className="font-semibold text-[#111215] tabular-nums">$13,000–$13,200 MXN</strong> con distribuidores o vendedores independientes, mientras que en la tienda oficial de{' '}
                <strong className="font-semibold text-[#111215]">Lenovo</strong> su precio de referencia es de{' '}
                <strong className="font-semibold text-[#111215] tabular-nums">$16,118 MXN</strong> con garantía directa de fábrica.
              </p>
            </div>

            <div className="rounded-2xl border border-[#FF6900]/30 bg-[#FFF8F3] p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#FF6900]">Ahorro en accesorios · ~11 días</p>
              <h3 className="mt-1.5 font-[var(--font-display)] text-base font-bold text-[#111215]">
                {ALIEXPRESS_ACCESSORIES_TIP.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-neutral-700">
                No descartes la <strong className="font-semibold text-[#111215]">OnePlus Pad 4</strong> ni la{' '}
                <strong className="font-semibold text-[#111215]">OnePlus Pad 3</strong> solo porque su caja no traiga teclado o lápiz: las piezas faltantes de estos combos —como teclados magnéticos, fundas y lápices— se pueden conseguir{' '}
                <strong className="font-semibold text-[#111215]">mucho más baratos por AliExpress</strong> y llegan en un promedio de{' '}
                <strong className="font-semibold text-[#111215] tabular-nums">11 días</strong>.
              </p>
            </div>
          </div>

          {/* Plain Spanish Hardware Explanation + Interactive 144 Hz / Aspect Ratio Demo */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/10 bg-white p-7 lg:col-span-7">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#111215]">
                ¿Qué significan estos datos en español simple?
              </h3>
              <div className="mt-5 space-y-5 text-[15px] leading-[1.68] text-neutral-700">
                <div>
                  <h4 className="font-semibold text-[#111215]">Pantalla LTPS a 144 Hz</h4>
                  <p className="mt-1">
                    Significa que cuando haces scroll en un documento largo, dibujas con el lápiz o mueves ventanas, la imagen responde al instante sin estelas ni tirones. Es incluso más rápida en refresco que muchas pantallas estándar de 60 o 120 Hz.
                  </p>
                </div>
                <div className="h-px bg-black/8" />
                <div>
                  <h4 className="font-semibold text-[#111215]">USB-C 3.2 con DisplayPort</h4>
                  <p className="mt-1">
                    No es un simple puerto para cargar batería. Te permite conectar la tablet directo a un proyector, tele o monitor con un solo cable y dar presentaciones o trabajar en pantalla grande sin llevar laptop.
                  </p>
                </div>
                <div className="h-px bg-black/8" />
                <p className="font-medium text-[#111215]">
                  Y ten algo muy claro desde ya: entre el equipo más accesible (~$13,000 MXN) y el más potente (~$16,004 MXN) hay apenas ~$3,000 pesos de diferencia —una fracción de lo que cuesta un iPad Pro sin lápiz ni teclado—, y los tres pertenecen a la gama alta real.
                </p>
              </div>
            </div>

            {/* Interactive Visual Comparison Widget: 7:5 vs 16:10 + 144Hz Feel */}
            <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-[#0A0A0C] p-7 text-white lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#FF8A3D]">Demo visual interactiva</p>
                <h3 className="mt-1.5 font-[var(--font-display)] text-lg font-bold">
                  Proporción 7:5 vs. 16:10 y fluidez 144 Hz
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  Compara el formato casi cuadrado tipo libro de las OnePlus frente al formato alargado de la Lenovo, y prueba la suavidad de movimiento.
                </p>

                <div className="mt-6 flex items-end justify-center gap-5 py-3">
                  <div className="flex flex-col items-center">
                    <div className="w-32 aspect-[7/5] rounded-lg border border-[#FF6900]/70 bg-[#FF6900]/10 flex flex-col items-center justify-center p-2">
                      <span className="font-[var(--font-mono)] text-xs font-semibold text-white">7:5</span>
                      <span className="text-[10px] text-neutral-300">13.2&quot; · Libro</span>
                    </div>
                    <span className="mt-2 text-[11px] text-neutral-400">OnePlus Pad 4 / 3</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-32 aspect-[16/10] rounded-lg border border-white/30 bg-white/5 flex flex-col items-center justify-center p-2">
                      <span className="font-[var(--font-mono)] text-xs font-semibold text-white">16:10</span>
                      <span className="text-[10px] text-neutral-300">12.7&quot; · Cine/PC</span>
                    </div>
                    <span className="mt-2 text-[11px] text-neutral-400">Lenovo Yoga Tab Plus</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-[var(--font-mono)] text-neutral-300">
                    {refreshDemoSlow ? 'Simulación 60 Hz estándar' : 'Fluidez 144 Hz LTPS'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRefreshDemoSlow((prev) => !prev)}
                    className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                  >
                    {refreshDemoSlow ? 'Ver 144 Hz' : 'Comparar vs 60 Hz'}
                  </button>
                </div>
                <div className="mt-3 relative h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    key={refreshDemoSlow ? 'slow' : 'fast'}
                    className="h-full w-16 rounded-full bg-[#FF6900]"
                    animate={{ x: ['0%', '380%', '0%'] }}
                    transition={
                      refreshDemoSlow
                        ? {
                            duration: 2.2,
                            repeat: Infinity,
                            ease: (v: number) => Math.floor(v * 12) / 12,
                          }
                        : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
