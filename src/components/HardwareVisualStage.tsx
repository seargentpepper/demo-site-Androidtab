import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand } from 'lucide-react';
import { TabletFinalist } from '../data/guideData';
import { LightboxImage } from './ImageLightbox';

interface HardwareVisualStageProps {
  tablet: TabletFinalist;
  onZoomImage?: (img: LightboxImage) => void;
}

type StageMode = 'photo' | 'multitask' | 'book' | 'studio';

const MODE_LABELS: { id: StageMode; label: string }[] = [
  { id: 'photo', label: 'Producto' },
  { id: 'multitask', label: 'Multiventana' },
  { id: 'book', label: 'Doble página' },
  { id: 'studio', label: '144 Hz' },
];

export function HardwareVisualStage({
  tablet,
  onZoomImage,
}: HardwareVisualStageProps) {
  const [mode, setMode] = useState<StageMode>('photo');
  const isWide = tablet.aspectRatio === '16:10';
  const hasStylus = tablet.id === 'pad3' || tablet.id === 'yoga';
  const hasKeyboard = tablet.id === 'yoga';

  return (
    <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-7 overflow-hidden">
      {/* Subtle Xiaomi studio radial glow behind device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${tablet.accentHex}38 0%, rgba(18,18,22,0) 68%)`,
        }}
      />

      {/* Top metadata row (unboxed text with typographic separators) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
        <div className="flex items-center gap-2 font-[var(--font-mono)] tabular-nums">
          <span className="text-white font-medium">{tablet.name}</span>
          <span aria-hidden="true">·</span>
          <span>{tablet.screenSize}</span>
          <span aria-hidden="true">·</span>
          <span>{tablet.aspectRatio}</span>
          <span aria-hidden="true">·</span>
          <span>{tablet.refreshRate}</span>
        </div>

        {/* Interactive product photo vs screen demo switcher */}
        <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
          {MODE_LABELS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6900] ${
                mode === item.id
                  ? 'bg-white text-[#0A0A0C]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Center Product Photo OR Interactive Screen Demo */}
      <div className="relative z-10 my-6 flex min-h-[300px] sm:min-h-[350px] items-center justify-center">
        <AnimatePresence mode="wait">
          {mode === 'photo' ? (
            <motion.div
              key={`${tablet.id}-photo`}
              initial={{ opacity: 0, scale: 0.97, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex w-full items-center justify-center rounded-xl bg-white p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              <img
                src={tablet.imageSrc}
                alt={tablet.imageAlt}
                referrerPolicy="no-referrer"
                className="h-[260px] sm:h-[310px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              {onZoomImage && (
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: tablet.imageSrc,
                      alt: tablet.imageAlt,
                      caption: `${tablet.name} · ${tablet.priceDisplay} · ${tablet.condition}`,
                    })
                  }
                  aria-label={`Ampliar foto de ${tablet.name}`}
                  className="absolute bottom-3 right-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0A0A0C]/85 px-3 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#FF6900] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  Ampliar
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`${tablet.id}-${mode}`}
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center w-full"
            >
              {/* Tablet metallic chassis */}
              <div
                className={`relative rounded-[20px] p-[7px] shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-all duration-300 ${
                  isWide ? 'w-full max-w-[440px] aspect-[16/10]' : 'w-full max-w-[395px] aspect-[7/5]'
                }`}
                style={{
                  background: `linear-gradient(145deg, ${tablet.accentHex} 0%, ${tablet.finishHex} 45%, #16181D 100%)`,
                }}
              >
                {/* Thin black bezel & active LTPS screen */}
                <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[#0D0E12] p-3">
                  <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/15" />

                  <div className="relative flex-1 overflow-hidden rounded-lg bg-[#15171F] p-2.5">
                    {mode === 'multitask' && (
                      <div className="grid h-full grid-cols-12 gap-2">
                        <div className="col-span-6 flex flex-col justify-between rounded-md border border-white/10 bg-[#1D202B] p-2.5">
                          <div>
                            <div className="text-[10px] font-semibold text-white">OnlyOffice</div>
                            <div className="mt-1.5 space-y-1">
                              <div className="h-1.5 w-4/5 rounded bg-white/25" />
                              <div className="h-1.5 w-full rounded bg-white/12" />
                              <div className="h-1.5 w-3/4 rounded bg-white/12" />
                            </div>
                          </div>
                          <div className="text-[9px] font-[var(--font-mono)] text-neutral-400">
                            Informe_2026.docx
                          </div>
                        </div>

                        <div className="col-span-6 flex flex-col justify-between rounded-md border border-white/10 bg-[#191B24] p-2.5">
                          <div>
                            <div className="text-[10px] font-semibold text-[#FF8A3D]">
                              {tablet.id === 'yoga' ? 'PC Mode · Firefox' : 'Open Canvas · Firefox'}
                            </div>
                            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                              <div className="h-8 rounded bg-white/8" />
                              <div className="h-8 rounded bg-white/8" />
                            </div>
                          </div>
                          <div className="text-[9px] font-[var(--font-mono)] text-neutral-400">
                            uBlock Origin activo
                          </div>
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className="absolute bottom-2.5 right-3 w-[44%] rounded-md border border-[#FF6900]/40 bg-[#111218]/95 p-2 shadow-lg"
                        >
                          <div className="flex items-center justify-between text-[9px] font-medium text-neutral-200">
                            <span>NoteCraft flotante</span>
                            <span className="font-[var(--font-mono)] text-[#FF8A3D]">Lápiz</span>
                          </div>
                          <svg
                            viewBox="0 0 120 26"
                            className="mt-1 h-5 w-full stroke-[#FF6900]"
                            fill="none"
                            strokeWidth="1.8"
                          >
                            <path d="M4 18 C 22 4, 38 22, 56 11 C 74 3, 94 21, 114 9" strokeLinecap="round" />
                          </svg>
                        </motion.div>
                      </div>
                    )}

                    {mode === 'book' && (
                      <div className="grid h-full grid-cols-2 gap-2">
                        <div className="flex flex-col justify-between rounded-md border border-white/10 bg-[#1E1F26] p-3">
                          <div className="text-[10px] font-semibold text-neutral-200">
                            PDFCraft · Pág. 142
                          </div>
                          <div className="space-y-1.5">
                            <div className="h-1.5 w-full rounded bg-white/20" />
                            <div className="h-1.5 w-11/12 rounded bg-[#FF6900]/45" />
                            <div className="h-1.5 w-4/5 rounded bg-white/15" />
                            <div className="h-1.5 w-full rounded bg-white/15" />
                          </div>
                          <div className="text-[9px] font-[var(--font-mono)] text-neutral-400">
                            {isWide ? '16:10 · Vista panorámica' : '7:5 · Formato libro real'}
                          </div>
                        </div>
                        <div className="flex flex-col justify-between rounded-md border border-white/10 bg-[#1E1F26] p-3">
                          <div className="text-[10px] font-semibold text-neutral-200">
                            PDFCraft · Pág. 143
                          </div>
                          <div className="space-y-1.5">
                            <div className="h-1.5 w-5/6 rounded bg-white/20" />
                            <div className="h-1.5 w-full rounded bg-white/15" />
                            <div className="h-1.5 w-3/4 rounded bg-white/15" />
                            <div className="h-1.5 w-2/3 rounded bg-white/15" />
                          </div>
                          <div className="text-[9px] font-[var(--font-mono)] text-neutral-400">
                            100% offline · Motor Rust
                          </div>
                        </div>
                      </div>
                    )}

                    {mode === 'studio' && (
                      <div className="flex h-full flex-col justify-between rounded-md border border-white/10 bg-[#171921] p-3">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-semibold text-white">ArtCraft · ProCraft + Drift</span>
                          <span className="font-[var(--font-mono)] text-[#FF8A3D]">144 Hz · GPU</span>
                        </div>
                        <div className="my-2 flex flex-1 items-center justify-center rounded bg-[#101218] p-2">
                          <svg viewBox="0 0 220 74" className="h-full w-full" fill="none">
                            <motion.path
                              d="M14 54 C 46 14, 86 64, 122 24 C 154 -4, 182 48, 206 18"
                              stroke="#FF6900"
                              strokeWidth="3"
                              strokeLinecap="round"
                              initial={{ pathLength: 0.2, opacity: 0.5 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            />
                            <path
                              d="M20 62 C 62 34, 112 66, 198 34"
                              stroke="rgba(255,255,255,0.22)"
                              strokeWidth="1.5"
                              strokeDasharray="4 4"
                            />
                          </svg>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="h-2 flex-1 rounded-sm bg-[#FF6900]/75" />
                          <div className="h-2 w-1/3 rounded-sm bg-white/25" />
                          <div className="h-2 w-1/4 rounded-sm bg-white/15" />
                        </div>
                      </div>
                    )}
                  </div>

                  {tablet.id === 'yoga' && (
                    <div className="mt-1.5 flex items-center justify-between px-2 text-[9px] font-[var(--font-mono)] text-neutral-400">
                      <span>PC Mode activo en DisplayPort</span>
                      <span>16 GB RAM</span>
                    </div>
                  )}
                </div>
              </div>

              {hasKeyboard && (
                <div className="mt-2.5 h-4 w-[88%] max-w-[400px] rounded-b-xl border border-white/15 bg-gradient-to-b from-[#2A2D35] to-[#191B20] shadow-md flex items-center justify-center">
                  <div className="h-1 w-16 rounded-full bg-white/20" />
                </div>
              )}

              {hasStylus && (
                <div className="mt-3 flex items-center gap-2 text-xs text-neutral-300">
                  <div className="h-1.5 w-28 rounded-full bg-gradient-to-r from-neutral-300 via-white to-[#FF6900]" />
                  <span className="font-[var(--font-mono)] text-[11px] text-neutral-300">
                    {tablet.id === 'yoga' ? 'Tab Pen Pro + Teclado incluidos' : 'Folio Case + Lápiz incluidos'}
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom spec caption */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
        <div className="text-neutral-300">
          <span className="font-medium text-white">{tablet.processor}</span>
          <span className="mx-2 text-neutral-500" aria-hidden="true">·</span>
          <span>{tablet.ram}</span>
          <span className="mx-2 text-neutral-500" aria-hidden="true">·</span>
          <span>{tablet.storage}</span>
        </div>
        <span className="font-[var(--font-mono)] text-[#FF8A3D] tabular-nums">
          {tablet.priceDisplay}
        </span>
      </div>
    </div>
  );
}
