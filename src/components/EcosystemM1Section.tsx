import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand, ExternalLink } from 'lucide-react';
import { ECOSYSTEM_BRIDGES, ECOSYSTEM_MEDIA, EcosystemBridge } from '../data/guideData';
import { LightboxImage } from './ImageLightbox';

interface EcosystemM1SectionProps {
  onZoomImage: (img: LightboxImage) => void;
}

function EcosystemFlowVisual({ demoType }: { demoType: EcosystemBridge['demoType'] }) {
  const demoMeta: Record<
    EcosystemBridge['demoType'],
    { leftLabel: string; centerBadge: string; rightLabel: string; detail: string }
  > = {
    localsend: {
      leftLabel: 'MacBook M1 · Video 2 GB / PDF 300 págs',
      centerBadge: 'Wi-Fi local directo · 0% compresión',
      rightLabel: 'Tablet Android · Recibido en segundos',
      detail: 'Sin internet, sin cuentas y sin destruir la calidad como WhatsApp.',
    },
    syncthing: {
      leftLabel: 'Carpeta MacBook M1 · Actualizada',
      centerBadge: 'Puente privado Syncthing · $0 / mes',
      rightLabel: 'Tablet Android · NoteCraft, PDFCraft, ArtCraft',
      detail: 'Sincronización silenciosa en doble vía usando solo el disco duro de tus propios equipos.',
    },
    display: {
      leftLabel: 'MacBook M1 · DeskPad + Sunshine',
      centerBadge: 'Moonlight Wi-Fi hasta 144 Hz / Weylus / scrcpy',
      rightLabel: 'Tablet Android · 2.ª Pantalla táctil + Lápiz',
      detail: 'Extiende macOS sin lag, dibuja directo con Weylus o controla la tablet con scrcpy.',
    },
    control: {
      leftLabel: 'MacBook M1 · Drift, videollamada o Slides',
      centerBadge: 'KDE Connect + Macro Deck',
      rightLabel: 'Tablet Android · Portapapeles + Botonera táctil',
      detail: 'Copia y pega entre equipos y controla atajos sin comprar un Stream Deck de ~$5,000 MXN.',
    },
    projector: {
      leftLabel: 'MacBook M1 se queda en casa',
      centerBadge: 'Un solo cable USB-C 3.2 DisplayPort',
      rightLabel: 'Tablet + Proyector · Notas en mano',
      detail: 'Cargas la mitad de peso y presentas diapositivas o infografías en pantalla gigante.',
    },
  };

  const current = demoMeta[demoType];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
        <span className="font-medium text-white">Simulación interactiva de flujo ARM</span>
        <span>MacBook M1 ↔ Tablet Android</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={demoType}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
            {/* MacBook M1 Node */}
            <div className="rounded-xl border border-white/10 bg-[#1A1B22] p-5 md:col-span-4">
              <p className="font-[var(--font-mono)] text-[11px] text-neutral-400">Equipo 01 · ARM</p>
              <p className="mt-1.5 font-[var(--font-display)] text-base font-bold text-white">
                MacBook M1
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">{current.leftLabel}</p>
            </div>

            {/* Animated Signal Bridge */}
            <div className="flex flex-col items-center justify-center py-2 md:col-span-4">
              <p className="text-center font-[var(--font-mono)] text-[11px] font-medium text-[#FF8A3D]">
                {current.centerBadge}
              </p>
              <div className="mt-3 relative h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full w-20 rounded-full bg-[#FF6900]"
                  animate={{ x: ['-30%', '280%'] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <p className="mt-3 text-center text-xs leading-relaxed text-neutral-400">
                {current.detail}
              </p>
            </div>

            {/* Tablet Android Node */}
            <div className="rounded-xl border border-[#FF6900]/35 bg-[#1A1B22] p-5 md:col-span-4">
              <p className="font-[var(--font-mono)] text-[11px] text-[#FF8A3D]">Equipo 02 · ARM</p>
              <p className="mt-1.5 font-[var(--font-display)] text-base font-bold text-white">
                Tablet Android 144 Hz
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">{current.rightLabel}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function EcosystemM1Section({ onZoomImage }: EcosystemM1SectionProps) {
  const [activeBridgeId, setActiveBridgeId] = useState<string>(ECOSYSTEM_BRIDGES[0].id);
  const activeBridge =
    ECOSYSTEM_BRIDGES.find((b) => b.id === activeBridgeId) ?? ECOSYSTEM_BRIDGES[0];

  return (
    <section
      id="ecosistema"
      className="bg-[#0A0A0C] text-[#F5F5F7] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#FF8A3D]">
            07. Ecosistema personal ARM · Apple Silicon + Android
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Cómo tu tablet Android y tu MacBook M1 se llevan mejor que el “ecosistema” cerrado de Apple
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.68] text-neutral-300">
            Aquí es donde se cae el mito más caro de la tecnología. Si ya tienes una{' '}
            <strong className="font-semibold text-white">MacBook M1</strong> y sumas una de estas tablets Android, en realidad estás armando un{' '}
            <strong className="font-semibold text-white">ecosistema personal de dispositivos ARM</strong> —chips pensados para dar muchísima potencia con cero ruido y{' '}
            <strong className="font-semibold text-white">muy poco desgaste de batería</strong>— conectado con{' '}
            <strong className="font-semibold text-white">software libre pensado para Apple Silicon</strong>.
          </p>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-neutral-400">
            ¿La ventaja? No pagas rentas en la nube, no dependes de que Apple te dé permiso y usas herramientas que avanzan mucho más rápido que las de cualquier marca. Mira la magia en tu día a día:
          </p>
        </div>

        {/* Visual Proof Duo: Real MacBook + Tablet Desk Scale & Second-Screen Stylus Workflow */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-white/10 bg-[#121216] p-4">
            <button
              type="button"
              onClick={() => onZoomImage(ECOSYSTEM_MEDIA.macbookSideBySide)}
              className="group relative overflow-hidden rounded-xl bg-[#0A0A0C] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
            >
              <img
                src={ECOSYSTEM_MEDIA.macbookSideBySide.src}
                alt={ECOSYSTEM_MEDIA.macbookSideBySide.alt}
                referrerPolicy="no-referrer"
                className="h-60 sm:h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0C]/80 text-white backdrop-blur-sm transition-colors group-hover:bg-[#FF6900]">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
            <p className="mt-3 px-1 text-xs leading-relaxed text-neutral-300">
              {ECOSYSTEM_MEDIA.macbookSideBySide.caption}
            </p>
          </div>

          <div className="flex flex-col rounded-2xl border border-white/10 bg-[#121216] p-4">
            <button
              type="button"
              onClick={() => onZoomImage(ECOSYSTEM_MEDIA.secondScreenStylus)}
              className="group relative overflow-hidden rounded-xl bg-white p-3 focus-visible:outline-2 focus-visible:outline-[#FF6900]"
            >
              <img
                src={ECOSYSTEM_MEDIA.secondScreenStylus.src}
                alt={ECOSYSTEM_MEDIA.secondScreenStylus.alt}
                referrerPolicy="no-referrer"
                className="h-60 sm:h-64 w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0C]/80 text-white backdrop-blur-sm transition-colors group-hover:bg-[#FF6900]">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
            <p className="mt-3 px-1 text-xs leading-relaxed text-neutral-300">
              {ECOSYSTEM_MEDIA.secondScreenStylus.caption}
            </p>
          </div>
        </div>

        {/* Interactive Flow Switcher & Visualizer */}
        <div className="mt-10 space-y-5">
          <div
            role="tablist"
            aria-label="Seleccionar flujo de conexión con MacBook M1"
            className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1.5"
          >
            {ECOSYSTEM_BRIDGES.map((bridge) => (
              <button
                key={bridge.id}
                role="tab"
                aria-selected={activeBridgeId === bridge.id}
                type="button"
                onClick={() => setActiveBridgeId(bridge.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6900] ${
                  activeBridgeId === bridge.id
                    ? 'bg-[#FF6900] text-white'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {bridge.index}. {bridge.subtitle.split('·')[0].trim()}
              </button>
            ))}
          </div>

          <EcosystemFlowVisual demoType={activeBridge.demoType} />
        </div>

        {/* All 5 Ecosystem Pillars in Full Detail (with Live Animated GIFs & Macro Deck photo) */}
        <div className="mt-12 space-y-6">
          {ECOSYSTEM_BRIDGES.map((bridge) => {
            const isActive = bridge.id === activeBridgeId;
            return (
              <article
                key={bridge.id}
                onClick={() => setActiveBridgeId(bridge.id)}
                className={`cursor-pointer rounded-2xl border p-7 sm:p-8 transition-colors duration-150 ${
                  isActive
                    ? 'border-[#FF6900]/45 bg-[#15151B]'
                    : 'border-white/10 bg-[#121216] hover:border-white/20'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-[var(--font-mono)] text-xs font-semibold text-[#FF8A3D] tabular-nums">
                      {bridge.index}.
                    </span>
                    <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white">
                      {bridge.title}: <span className="text-[#FF8A3D]">{bridge.subtitle}</span>
                    </h3>
                  </div>
                  <span className="text-xs text-neutral-400">{bridge.tools}</span>
                </div>

                {bridge.whatIsIt && (
                  <p className="mt-4 text-[15px] leading-[1.68] text-neutral-300">
                    <strong className="font-semibold text-white">¿Qué es?</strong> {bridge.whatIsIt}
                  </p>
                )}

                {bridge.wowMoment && (
                  <p className="mt-3 text-[15px] leading-[1.68] text-neutral-300">
                    <strong className="font-semibold text-white">El momento “wow”:</strong>{' '}
                    {bridge.wowMoment}
                  </p>
                )}

                {bridge.summary && (
                  <p className="mt-4 text-[15px] leading-[1.68] text-neutral-300">
                    {bridge.summary}
                  </p>
                )}

                {bridge.bullets && (
                  <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {bridge.bullets.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1B1B22] p-5"
                      >
                        <div>
                          {/* Live Animated GIF or Real Hardware Photo directly inside the tool card */}
                          {item.media && (
                            <div className="mb-4">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onZoomImage(item.media!);
                                }}
                                className="group relative block w-full overflow-hidden rounded-lg border border-white/10 bg-[#0D0E12] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                              >
                                <img
                                  src={item.media.src}
                                  alt={item.media.alt}
                                  referrerPolicy="no-referrer"
                                  className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                />
                                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0C]/85 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#FF6900]">
                                  <Expand className="h-3 w-3" aria-hidden="true" />
                                  {item.media.isGif ? 'Ampliar demo' : 'Ampliar foto'}
                                </span>
                              </button>
                              <p className="mt-2 text-[11px] leading-snug text-neutral-400">
                                {item.media.caption}
                              </p>
                            </div>
                          )}

                          <h4 className="font-[var(--font-display)] text-base font-bold text-white">
                            {item.label}
                          </h4>
                          <p className="mt-2 text-sm leading-[1.65] text-neutral-300">
                            {item.text}
                          </p>
                        </div>

                        {item.link && (
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A3D] underline decoration-[#FF8A3D]/40 underline-offset-4 hover:text-white hover:decoration-white"
                          >
                            {item.link.label}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
