import { useState } from 'react';
import { Expand, ExternalLink } from 'lucide-react';
import { ANDROID_REASONS, SUITE_APPS, SuiteApp } from '../data/guideData';
import { LightboxImage } from './ImageLightbox';

type CategoryFilter = 'todas' | SuiteApp['category'];

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'todas', label: 'Toda la suite (9)' },
  { id: 'creatividad', label: 'Creatividad y Video' },
  { id: 'documentos', label: 'PDF y Oficina' },
  { id: 'lectura', label: 'Lectura y Manga' },
  { id: 'productividad', label: 'Web, Notas e IA' },
];

interface FreeSuiteSectionProps {
  onZoomImage: (img: LightboxImage) => void;
}

export function FreeSuiteSection({ onZoomImage }: FreeSuiteSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('todas');

  const visibleApps =
    filter === 'todas'
      ? SUITE_APPS
      : SUITE_APPS.filter((app) => app.category === filter);

  return (
    <section
      id="suite"
      className="bg-[#0A0A0C] text-[#F5F5F7] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Intro: Keep your MacBook M1, break out of Apple's software cage */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#FF8A3D]">
              03. Software vivo · Sin suscripciones ni muros
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Conserva tu MacBook M1, pero salte de la jaula del software de Apple
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-neutral-400">
              No tienes que tirar tu MacBook M1 ni renunciar a ella. Es una excelente computadora. El cambio enorme está en romper el ecosistema cerrado de software para no quedar atrapado en una sola marca.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-white/10 bg-[#121216] p-7 lg:grid-cols-3 text-[15px] leading-[1.68] text-neutral-300">
          <p>
            Si ya tienes una <strong className="font-semibold text-white">MacBook M1</strong> (o te atrae el mundo Apple), vale la pena hacer una pausa aquí. Cuando observas por qué la mayoría de la gente compra una Mac, casi nadie la eligió pensando en usar <em>Pages</em>, <em>Numbers</em>, <em>Keynote</em> o en pagar <em>iCloud</em> todos los meses. La compraron por la marca, por su diseño y porque su hardware se siente rápido y silencioso.
          </p>
          <p>
            <strong className="font-semibold text-white">No tienes que tirar tu MacBook M1 ni renunciar a ella.</strong> Es una excelente computadora. Lo que sí puedes hacer —y es un cambio enorme— es{' '}
            <strong className="font-semibold text-white">romper el ecosistema cerrado de software de Apple</strong> para no quedar atrapado en una sola marca cada vez que necesites una tablet, un teléfono o guardar tus archivos.
          </p>
          <p>
            Al dar ese paso, pasas de depender de suscripciones a estrenar un{' '}
            <strong className="font-semibold text-white">software vivo que tú también puedes moldear</strong>: en las empresas tradicionales, si te falta una función, solo esperas años a ver si algún día la agregan; en el{' '}
            <strong className="font-semibold text-white">software libre</strong>, puedes entrar a internet, proponer lo que necesitas en la comunidad del proyecto y, si es una buena idea, otros programadores la pueden construir e integrar al software que usas todos los días.
          </p>
        </div>

        {/* Suite Heading & Interactive Category Filter */}
        <div className="mt-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Tu nueva suite libre, programa por programa: por qué vas a alucinar
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-400">
              Para que veas que no se trata de “programas feos o básicos”, aquí tienes exactamente qué es cada herramienta que vas a usar, qué software caro reemplaza y qué la hace tan especial. Haz clic en cualquier captura para ampliarla.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar programas por categoría"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                role="tab"
                aria-selected={filter === opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6900] ${
                  filter === opt.id
                    ? 'bg-[#FF6900] text-white'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid of Open-Source Tools with Real Visual Proof */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleApps.map((app) => {
            const isFullWidth =
              Boolean(app.subModules) ||
              Boolean(app.featurePillars) ||
              app.id === 'pdfcraft' ||
              app.id === 'onlyoffice';
            const isPdfCraft = app.id === 'pdfcraft';
            const singlePortraitMedia =
              app.media && app.media.length === 1 && app.media[0].aspect === 'portrait'
                ? app.media[0]
                : null;
            const singleLandscapeMedia =
              app.media && app.media.length === 1 && app.media[0].aspect === 'landscape'
                ? app.media[0]
                : null;

            return (
              <article
                key={app.id}
                className={`flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141418] p-7 ${
                  isFullWidth ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Layout A: PDFCraft full-width editorial split with real Rust UI screenshot */}
                {isPdfCraft && singleLandscapeMedia ? (
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400">
                        <span className="font-medium text-[#FF8A3D]">{app.replaces}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.tagline}</span>
                      </div>
                      <h4 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-white">
                        {app.name}
                      </h4>
                      <p className="mt-3 text-[15px] leading-[1.68] text-neutral-300">
                        {app.description}
                      </p>
                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm leading-relaxed text-neutral-300">
                        {app.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6900]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-6">
                      <button
                        type="button"
                        onClick={() => onZoomImage(singleLandscapeMedia)}
                        className="group relative block w-full overflow-hidden rounded-xl border border-white/15 bg-white p-2 text-left transition-colors hover:border-[#FF6900]/60 focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                      >
                        <img
                          src={singleLandscapeMedia.src}
                          alt={singleLandscapeMedia.alt}
                          referrerPolicy="no-referrer"
                          className="h-[320px] sm:h-[360px] w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0C]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                          Ver interfaz completa
                        </span>
                      </button>
                      <p className="mt-2.5 text-xs text-neutral-400">
                        {singleLandscapeMedia.caption}
                      </p>
                    </div>
                  </div>
                ) : singlePortraitMedia ? (
                  /* Layout B: Portrait real-device photo (Moon+ Reader & Comics/Manga) side-by-side with copy */
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-stretch">
                    <div className="flex flex-col justify-between sm:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400">
                          <span className="font-medium text-[#FF8A3D]">{app.replaces}</span>
                          <span aria-hidden="true">·</span>
                          <span>{app.tagline}</span>
                        </div>
                        <h4 className="mt-3 font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white">
                          {app.name}
                        </h4>
                        <p className="mt-3 text-[14.5px] leading-[1.68] text-neutral-300">
                          {app.description}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-neutral-300">
                          {app.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6900]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col sm:col-span-5">
                      <button
                        type="button"
                        onClick={() => onZoomImage(singlePortraitMedia)}
                        className="group relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                      >
                        <img
                          src={singlePortraitMedia.src}
                          alt={singlePortraitMedia.alt}
                          referrerPolicy="no-referrer"
                          className="h-full max-h-[360px] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0C]/80 text-white backdrop-blur-sm transition-colors group-hover:bg-[#FF6900]">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                      <p className="mt-2 text-[11px] leading-snug text-neutral-400">
                        {singlePortraitMedia.caption}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Layout C: ArtCraft, OnlyOffice, NoteCraft, and standard cards */
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400">
                        <span className="font-medium text-[#FF8A3D]">{app.replaces}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.tagline}</span>
                      </div>
                      {app.link && (
                        <a
                          href={app.link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A3D] underline decoration-[#FF8A3D]/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white whitespace-nowrap shrink-0"
                        >
                          {app.link.label}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <h4 className="mt-3 font-[var(--font-display)] text-xl sm:text-2xl font-bold text-white">
                      {app.name}
                    </h4>

                    <p className="mt-3 text-[15px] leading-[1.68] text-neutral-300">
                      {app.description}
                    </p>

                    {/* ArtCraft 3-Image Visual Proof Strip */}
                    {app.media && app.media.length === 3 && (
                      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-[220px_1fr_1fr]">
                        {app.media.map((img, i) => (
                          <div key={img.src} className="flex flex-col">
                            <button
                              type="button"
                              onClick={() => onZoomImage(img)}
                              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D0E12] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                            >
                              <img
                                src={img.src}
                                alt={img.alt}
                                referrerPolicy="no-referrer"
                                className={`h-56 w-full transition-transform duration-300 group-hover:scale-[1.02] ${
                                  i === 0 ? 'object-contain bg-[#111320] p-1' : 'object-cover'
                                }`}
                              />
                              <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0C]/80 text-white backdrop-blur-sm transition-colors group-hover:bg-[#FF6900]">
                                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            </button>
                            <p className="mt-2 text-xs leading-snug text-neutral-400">
                              {img.caption}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 2-Image Landscape Showcase (OnlyOffice & NoteCraft) */}
                    {app.media && app.media.length === 2 && (
                      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                        {app.media.map((img) => (
                          <div key={img.src} className="flex flex-col">
                            <button
                              type="button"
                              onClick={() => onZoomImage(img)}
                              className="group relative overflow-hidden rounded-xl border border-white/12 bg-[#0D0E12] focus-visible:outline-2 focus-visible:outline-[#FF6900]"
                            >
                              <img
                                src={img.src}
                                alt={img.alt}
                                referrerPolicy="no-referrer"
                                className="h-60 sm:h-64 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0C]/85 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#FF6900]">
                                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                                Ampliar
                              </span>
                            </button>
                            <p className="mt-2 text-xs leading-snug text-neutral-400">
                              {img.caption}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Sub-modules for ArtCraft */}
                    {app.subModules && (
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {app.subModules.map((sub) => (
                          <div
                            key={sub.name}
                            className="rounded-xl border border-white/10 bg-[#1B1B21] p-5"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h5 className="font-[var(--font-display)] text-base font-bold text-white">
                                {sub.name}
                              </h5>
                              <span className="text-xs text-[#FF8A3D]">{sub.replaces}</span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                              {sub.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Feature Pillars for NoteCraft (Why NoteCraft in Spanish) */}
                    {app.featurePillars && (
                      <div className="mt-6">
                        <p className="text-xs font-semibold text-[#FF8A3D]">
                          Por qué elegir NoteCraft en lugar de OneNote
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          {app.featurePillars.map((pillar, index) => (
                            <div
                              key={pillar.title}
                              className="rounded-xl border border-white/10 bg-[#1B1B21] p-4"
                            >
                              <p className="font-[var(--font-mono)] text-[11px] text-[#FF8A3D] tabular-nums">
                                0{index + 1}.
                              </p>
                              <h5 className="mt-1 font-[var(--font-display)] text-sm font-bold text-white">
                                {pillar.title}
                              </h5>
                              <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                                {pillar.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Highlights list */}
                    {!app.subModules && !app.featurePillars && (
                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm leading-relaxed text-neutral-300">
                        {app.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6900]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Reassurance Note (e.g. OnlyOffice zero broken documents guarantee) */}
                    {app.reassuranceNote && (
                      <div className="mt-6 rounded-xl border border-[#FF6900]/30 bg-[#FF6900]/[0.07] p-5">
                        <h5 className="font-[var(--font-display)] text-sm font-bold text-white">
                          {app.reassuranceNote.title}
                        </h5>
                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-200">
                          {app.reassuranceNote.body}
                        </p>
                      </div>
                    )}

                    {/* ArtCraft 2027 Roadmap Note */}
                    {app.roadmapNote && (
                      <div className="mt-6 rounded-xl border border-[#FF6900]/30 bg-[#FF6900]/[0.07] p-5 text-sm leading-relaxed text-neutral-200">
                        {app.roadmapNote}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Why Android allows this and Apple App Store doesn't */}
        <div className="mt-20 rounded-2xl border border-white/10 bg-[#121216] p-7 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#FF8A3D]">
              La diferencia estructural
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
              ¿Por qué en Android puedes tener y controlar todo esto y en la App Store de Apple no?
            </h3>
            <p className="mt-3 text-[15px] leading-[1.68] text-neutral-300">
              Aquí hay una verdad incómoda que nadie te cuenta cuando te recomiendan un iPad por inercia:{' '}
              <strong className="font-semibold text-white">
                no basta con tener buen hardware si el dueño de la tienda decide qué puedes instalar y qué no.
              </strong>{' '}
              En Android, una suite independiente como <em>ArtCraft</em>, <em>PDFCraft</em>, <em>NoteCraft</em>, <em>Drift</em> o <em>LocalSend</em> florece rapidísimo por cuatro razones muy concretas:
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ANDROID_REASONS.map((reason) => (
              <div
                key={reason.index}
                className="border-t border-white/10 pt-5"
              >
                <p className="font-[var(--font-mono)] text-xs font-medium text-[#FF8A3D] tabular-nums">
                  {reason.index}.
                </p>
                <h4 className="mt-2 font-[var(--font-display)] text-lg font-bold text-white">
                  {reason.title}
                </h4>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-neutral-300">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
