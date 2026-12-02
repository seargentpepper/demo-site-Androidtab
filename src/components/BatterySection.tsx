import { useState } from 'react';
import {
  BATTERY_ROWS,
  BATTERY_TAKEAWAYS,
  POWER_VS_M1_BENCHMARK,
} from '../data/guideData';

type BatteryScenario = 'standby' | 'light' | 'heavy';

const SCENARIO_TABS: { id: BatteryScenario; label: string }[] = [
  { id: 'standby', label: 'Standby (días sin usarla)' },
  { id: 'light', label: 'Uso tranquilo todo el día' },
  { id: 'heavy', label: 'Potencia máxima (Drift y emuladores)' },
];

export function BatterySection() {
  const [scenario, setScenario] = useState<BatteryScenario>('standby');

  const scenarioHeader: Record<
    BatteryScenario,
    { title: string; subtitle: string; maxVal: number; unit: string }
  > = {
    standby: {
      title: 'Duración en Standby sin hacer nada durante días (reposo con Wi-Fi)',
      subtitle:
        'Cuánto aguanta cada equipo guardado en la mochila o en el escritorio sin drenarse solo.',
      maxVal: 70,
      unit: 'días',
    },
    light: {
      title: 'Uso tranquilo durante todo el día (lectura, web, OnlyOffice, NoteCraft, video)',
      subtitle:
        'Autonomía real en jornadas normales con brillo moderado frente a tu MacBook Air M1.',
      maxVal: 25,
      unit: 'horas',
    },
    heavy: {
      title: 'Potencia máxima exigida (renderizado de video en Drift o emuladores Android)',
      subtitle:
        'Horas continuas pidiéndole el 100% al chip en edición exigente o emuladores de consolas.',
      maxVal: 9,
      unit: 'horas',
    },
  };

  const activeMeta = scenarioHeader[scenario];

  return (
    <section
      id="bateria"
      className="bg-white text-[#111215] py-20 lg:py-28 border-t border-black/5"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#FF6900]">
              08. Autonomía y desempeño ARM · Frente a tu MacBook M1
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111215]">
              Batería real en equipo ARM: ¿cuánto aguantan comparadas con tu MacBook M1?
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-neutral-600">
              Si ya usas una <strong className="font-semibold text-[#111215]">MacBook Air M1</strong>, sabes lo liberador que es salir de casa sin el cargador y saber que, aunque la dejes dormida todo el fin de semana, al abrir la tapa sigue casi igual de carga. Eso no es magia de Apple: es la eficiencia de la arquitectura <strong className="font-semibold text-[#111215]">ARM</strong>, y estas tablets juegan en esa misma liga.
            </p>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-neutral-600">
              Además, al repartir tus tareas entre dos equipos ARM (por ejemplo, leer, anotar PDFs y presentar en la tablet, y dejar la edición pesada en tu MacBook),{' '}
              <strong className="font-semibold text-[#111215]">cuidas la vida útil de ambas baterías</strong> evitando ciclos de carga innecesarios.
            </p>
          </div>
        </div>

        {/* 3-Scenario Interactive Visual Battery Comparator */}
        <div className="mt-10 rounded-2xl border border-black/10 bg-[#F7F7F9] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#111215]">
                {activeMeta.title}
              </h3>
              <p className="mt-1 text-xs text-neutral-600">{activeMeta.subtitle}</p>
            </div>

            <div
              role="tablist"
              aria-label="Seleccionar escenario de batería"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-black/10 bg-white p-1 self-start"
            >
              {SCENARIO_TABS.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={scenario === tab.id}
                  type="button"
                  onClick={() => setScenario(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6900] ${
                    scenario === tab.id
                      ? 'bg-[#111215] text-white'
                      : 'text-neutral-600 hover:text-[#111215]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {BATTERY_ROWS.map((row) => {
              const value =
                scenario === 'standby'
                  ? row.standbyDaysVisual
                  : scenario === 'light'
                    ? row.lightHoursMax
                    : row.heavyHoursMax;

              const widthPercent = Math.min(100, Math.round((value / activeMeta.maxVal) * 100));

              const labelText =
                scenario === 'standby'
                  ? row.standbyShortLabel
                  : scenario === 'light'
                    ? row.lightUse
                    : row.heavyUse;

              const subDetail =
                scenario === 'standby'
                  ? row.standbyDetail
                  : scenario === 'light'
                    ? row.lightDetail
                    : row.heavyDetail;

              return (
                <div key={row.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <div>
                      <span className="font-bold text-[#111215]">{row.device}</span>
                      <span className="ml-2 font-[var(--font-mono)] text-xs text-neutral-500 tabular-nums">
                        {row.capacity}
                      </span>
                    </div>
                    <span className="font-[var(--font-mono)] text-xs sm:text-sm font-semibold text-[#111215] tabular-nums">
                      {labelText}
                    </span>
                  </div>
                  <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-black/8">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        row.isReference
                          ? 'bg-neutral-500'
                          : (scenario === 'standby' && row.id === 'pad3') ||
                              (scenario !== 'standby' && row.id === 'pad4')
                            ? 'bg-[#FF6900]'
                            : 'bg-[#111215]'
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-600">{subDetail}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Complete ARM Battery Benchmark Table */}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/10 bg-[#F7F7F9] text-xs font-semibold text-neutral-600">
                <th className="px-5 py-4">Equipo ARM</th>
                <th className="px-5 py-4">Capacidad y tiempo de carga</th>
                <th className="px-5 py-4">Uso tranquilo (lectura, web, docs, video)</th>
                <th className="px-5 py-4">Potencia máxima (Drift, 144 Hz, emuladores)</th>
                <th className="px-5 py-4">Standby verificado (días sin usarla)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/8">
              {BATTERY_ROWS.map((row) => (
                <tr
                  key={row.id}
                  className={row.isReference ? 'bg-[#F7F7F9]/75' : 'hover:bg-[#F7F7F9]/50'}
                >
                  <td className="px-5 py-4 align-top">
                    <div className="font-bold text-[#111215]">{row.device}</div>
                    <div className="mt-0.5 text-xs text-neutral-500">{row.subtitle}</div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="font-[var(--font-mono)] font-semibold text-[#111215] tabular-nums">
                      {row.capacity}
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-600">{row.charging}</div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="font-semibold text-[#111215] tabular-nums">{row.lightUse}</div>
                    <div className="mt-0.5 text-xs text-neutral-600">{row.lightDetail}</div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="font-semibold text-[#111215] tabular-nums">{row.heavyUse}</div>
                    <div className="mt-0.5 text-xs text-neutral-600">{row.heavyDetail}</div>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="font-semibold text-[#111215] tabular-nums">{row.standby}</div>
                    <div className="mt-0.5 text-xs text-neutral-600">{row.standbyDetail}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Visual Power & Unlocked Capability Chart vs. MacBook M1 + iPad Pro Reality Check */}
        <div className="mt-16 rounded-2xl border border-black/10 bg-[#0A0A0C] p-7 sm:p-10 text-white">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#FF8A3D]">
              Potencia real aprovechable vs. tu MacBook M1
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Un compañero desbloqueado a la altura de tu M1 (y por qué el iPad Pro se queda corto en la práctica)
            </h3>
            <p className="mt-3 text-[15px] leading-[1.68] text-neutral-300">
              Al estar completamente desbloqueadas por software, estas tablets Android equivalen a llevar un{' '}
              <strong className="font-semibold text-white">
                compañero con potencia similar a tu MacBook M1 dependiendo de cada tarea
              </strong>
              : mueven renderizado de video en <strong className="font-semibold text-white">Drift</strong>, apps nativas en Rust y hasta{' '}
              <strong className="font-semibold text-white">emuladores de consolas</strong> ideales para Android. En cambio, el{' '}
              <strong className="font-semibold text-white">iPad Pro</strong> —aunque presuma más fuerza en papel— es menos funcional al mismo nivel porque Apple no lo habilita por software y jamás ha permitido usarlo con esta libertad.
            </p>
          </div>

          {/* Chart Legend */}
          <div className="mt-7 flex flex-wrap items-center gap-6 text-xs text-neutral-300">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-5 rounded-sm bg-white/35" aria-hidden="true" />
              <span>Potencia bruta del chip en papel</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-5 rounded-sm bg-[#FF6900]" aria-hidden="true" />
              <span>Capacidad real desbloqueada (Drift, emuladores, software libre, extensiones)</span>
            </div>
          </div>

          {/* Comparative Dual-Bar Chart */}
          <div className="mt-6 space-y-6">
            {POWER_VS_M1_BENCHMARK.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-5 ${
                  item.isLocked
                    ? 'border-red-500/35 bg-red-500/[0.06]'
                    : item.isReference
                      ? 'border-white/20 bg-white/[0.05]'
                      : 'border-white/10 bg-[#141418]'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-[var(--font-display)] text-base font-bold text-white">
                      {item.device}
                    </span>
                    <span className="ml-2 text-xs text-neutral-400">{item.chip}</span>
                  </div>
                  <span
                    className={`font-[var(--font-mono)] text-xs font-semibold ${
                      item.isLocked ? 'text-red-400' : 'text-[#FF8A3D]'
                    }`}
                  >
                    {item.statusLabel}
                  </span>
                </div>

                {/* Two bars: Paper Power vs Real Unlocked Capability */}
                <div className="mt-4 space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span>Potencia bruta en papel</span>
                      <span className="font-[var(--font-mono)] tabular-nums">
                        {item.rawPowerPercent}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-white/40"
                        style={{ width: `${item.rawPowerPercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-neutral-200">
                      <span>Potencia real aprovechable sin candados</span>
                      <span className="font-[var(--font-mono)] font-semibold tabular-nums">
                        {item.unlockedUtilityPercent}%
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${
                          item.isLocked ? 'bg-red-500' : 'bg-[#FF6900]'
                        }`}
                        style={{ width: `${item.unlockedUtilityPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-neutral-300">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Takeaways */}
        <div className="mt-14">
          <h3 className="font-[var(--font-display)] text-xl font-bold text-[#111215]">
            Lo que esto significa en tu día a día
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BATTERY_TAKEAWAYS.map((item) => (
              <div
                key={item.model}
                className="rounded-2xl border border-black/10 bg-[#F7F7F9] p-6"
              >
                <p className="text-xs font-semibold text-[#FF6900]">{item.model}</p>
                <h4 className="mt-2 font-[var(--font-display)] text-base font-bold text-[#111215]">
                  {item.headline}
                </h4>
                <p className="mt-2 text-sm leading-[1.65] text-neutral-700">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
