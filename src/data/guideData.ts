export type TabletId = 'pad4' | 'pad3' | 'yoga';

export interface MythItem {
  id: string;
  myth: string;
  verdict: string;
  reality: string;
  tools: string;
}

export interface TabletFinalist {
  id: TabletId;
  rank: string;
  rankSubtitle: string;
  name: string;
  condition: string;
  storage: string;
  priceDisplay: string;
  priceShort: string;
  priceSecondary?: string;
  screenSize: string;
  aspectRatio: '7:5' | '16:10';
  resolution: string;
  refreshRate: string;
  screenSummary: string;
  screenDetail: string;
  processor: string;
  ram: string;
  chipDetail: string;
  displayPort: string;
  accessories: string;
  accessoriesShort: string;
  finishColor: string;
  finishHex: string;
  accentHex: string;
  suitePoints: {
    title: string;
    description: string;
  }[];
  scores: {
    heavyApps: number;
    heavyAppsNote: string;
    multitasking: number;
    multitaskingNote: string;
    projector: number;
    projectorNote: string;
    global: number;
  };
  longevity: {
    years: string;
    until: string;
    barPercent: number;
    whyItLasts: string;
    whenItAges: string;
  };
  decisionSummary: string;
  decisionProfile: string;
  imageSrc: string;
  imageAlt: string;
  /** Ruta lista para sustituir por fotografía real o video demo más adelante */
  mediaSlotLabel: string;
}

export interface SuiteApp {
  id: string;
  name: string;
  category: 'creatividad' | 'documentos' | 'lectura' | 'productividad';
  replaces: string;
  tagline: string;
  description: string;
  highlights: string[];
  media?: {
    src: string;
    alt: string;
    caption: string;
    aspect?: 'landscape' | 'portrait';
  }[];
  subModules?: {
    name: string;
    replaces: string;
    description: string;
  }[];
  featurePillars?: {
    title: string;
    description: string;
  }[];
  reassuranceNote?: {
    title: string;
    body: string;
  };
  link?: {
    label: string;
    href: string;
  };
  roadmapNote?: string;
}

export interface AndroidReason {
  index: string;
  title: string;
  description: string;
}

export interface EcosystemBridge {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tools: string;
  whatIsIt?: string;
  wowMoment?: string;
  bullets?: {
    label: string;
    text: string;
    media?: {
      src: string;
      alt: string;
      caption: string;
      isGif?: boolean;
    };
    link?: { label: string; href: string };
  }[];
  summary?: string;
  demoType: 'localsend' | 'syncthing' | 'display' | 'control' | 'projector';
}

export interface BatteryRow {
  id: string;
  device: string;
  subtitle: string;
  isReference?: boolean;
  capacity: string;
  charging: string;
  lightUse: string;
  lightHoursMax: number;
  lightDetail: string;
  heavyUse: string;
  heavyHoursMax: number;
  heavyDetail: string;
  standby: string;
  standbyDaysVisual: number;
  standbyShortLabel: string;
  standbyDetail: string;
}

export interface PowerVsM1Row {
  id: string;
  device: string;
  chip: string;
  isReference?: boolean;
  isLocked?: boolean;
  rawPowerPercent: number;
  unlockedUtilityPercent: number;
  summary: string;
  statusLabel: string;
}

export const MYTHS: MythItem[] = [
  {
    id: 'ecosystem',
    myth: '“Solo Apple se conecta bonito con tu MacBook”',
    verdict: 'Falso.',
    reality:
      'Con herramientas gratuitas como LocalSend, Syncthing o Moonlight, puedes pasar archivos al instante sin internet, sincronizar tus carpetas en silencio y usar tu tablet como segunda pantalla táctil sin lag.',
    tools: 'LocalSend · Syncthing · Moonlight',
  },
  {
    id: 'longevity',
    myth: '“Las tablets fuera de Apple envejecen rápido”',
    verdict: 'Falso.',
    reality:
      'Los procesadores actuales de gama alta (como la familia Snapdragon 8 Elite) tienen potencia de sobra para 6 a 8 años de trabajo real.',
    tools: 'Snapdragon 8 Elite · 6 a 8 años de vida útil',
  },
  {
    id: 'software',
    myth: '“El software de una empresa grande siempre es mejor”',
    verdict: 'Al revés.',
    reality:
      'Las marcas cerradas suelen dosificar funciones nuevas año con año para convencerte de comprar el siguiente modelo. En cambio, el software libre lo construyen comunidades de desarrolladores en todo el mundo que resuelven problemas reales a toda velocidad, sin candados comerciales y gratis.',
    tools: 'Código abierto · Sin rentas · Mejoras constantes',
  },
];

export const TABLETS: TabletFinalist[] = [
  {
    id: 'pad4',
    rank: '1.º Lugar',
    rankSubtitle: 'La más completa',
    name: 'OnePlus Pad 4',
    condition: 'Nueva · Verde · 512 GB',
    storage: '512 GB UFS 4.1',
    priceDisplay: '~$16,004 MXN',
    priceShort: '~$16,004',
    screenSize: '13.2"',
    aspectRatio: '7:5',
    resolution: 'LTPS 3.4K (3392 × 2400)',
    refreshRate: '144 Hz',
    screenSummary: '13.2" LTPS 3.4K a 144 Hz',
    screenDetail: 'Imagen ultra nítida y movimiento súper suave en proporción 7:5 tipo libro.',
    processor: 'Snapdragon 8 Elite Gen 5',
    ram: '12 GB RAM',
    chipDetail: 'Núcleos Oryon en 3 nm avanzados + NPU de IA + almacenamiento UFS 4.1',
    displayPort: 'Sí · USB-C 3.2 con DisplayPort',
    accessories:
      'Ninguno (solo tablet, cable y cargador; lápiz y teclado se compran aparte — y se consiguen mucho más baratos por AliExpress con llegada en ~11 días)',
    accessoriesShort: 'Tablet + cable + cargador 80W (lápiz/teclado vía AliExpress ~11 días)',
    finishColor: 'Verde',
    finishHex: '#2F483E',
    accentHex: '#3A6B57',
    suitePoints: [
      {
        title: 'Snapdragon 8 Elite Gen 5 + NPU de IA + UFS 4.1',
        description:
          'Esa combinación es dinamita pura para Drift, PDFCraft y la suite ArtCraft. La unidad neuronal (NPU) acelera las funciones de IA locales (como generar subtítulos automáticos o recortar fondos en Drift), exporta video más rápido y hace que abrir PDFs de cientos de páginas en PDFCraft, editar fotos pesadas en PhotoCraft, manipular vectores en VectorCraft, maquetar infografías en InDesignCraft o pintar lienzos con muchas capas en ProCraft sea instantáneo.',
      },
      {
        title: 'Pantalla 13.2" proporción 7:5 a 144 Hz + Open Canvas (OxygenOS 16)',
        description:
          'Su forma casi cuadrada (muy parecida a dos hojas de papel tamaño carta/A4 juntas) aprovecha al máximo el modo de dos páginas de PDFCraft y Moon+ Reader, resulta espectacular para leer manga a doble página y te da un lienzo comodísimo para diseñar en InDesignCraft o VectorCraft. Además, Open Canvas te deja abrir OnlyOffice y Mozilla Firefox (o NotebookLM junto a tus PDFs) lado a lado a tamaño real mientras NoteCraft flota encima sin taparte el trabajo, y los 144 Hz hacen que dibujar en ProCraft o retocar en PhotoCraft se sienta como tinta sobre papel (con mejor control de temperatura en jornadas largas).',
      },
      {
        title: 'USB-C 3.2 con DisplayPort',
        description:
          'Conectas un solo cable al proyector y presentas tus diapositivas de OnlyOffice o infografías de InDesignCraft en grande mientras ves tus notas de orador en la tablet.',
      },
    ],
    scores: {
      heavyApps: 9.8,
      heavyAppsNote:
        'Snapdragon 8 Elite Gen 5 + UFS 4.1: respuesta instantánea en PhotoCraft/ProCraft y la más rápida exportando video o IA local.',
      multitasking: 9.8,
      multitaskingNote:
        '13.2" (7:5) con Open Canvas en OxygenOS 16: OnlyOffice y Mozilla completos + NoteCraft flotante y gran control térmico.',
      projector: 9.5,
      projectorNote:
        'DisplayPort de altísima estabilidad para proyectar diapositivas mientras lees tus notas en la tablet.',
      global: 9.7,
    },
    longevity: {
      years: '7 a 8 años de vigencia',
      until: 'Hasta 2033–2034',
      barPercent: 100,
      whyItLasts:
        'Usa núcleos personalizados Oryon de nueva generación fabricados en 3 nanómetros avanzados, una unidad neuronal (NPU) lista para IA local y memoria ultrarrápida UFS 4.1.',
      whenItAges:
        'En los próximos 5 años apenas le vas a exigir una fracción de lo que puede dar en OnlyOffice, Mozilla, InDesignCraft o Moon+ Reader. Solo empezará a sentirse superada hacia 2033 o 2034, cuando editar video en 8K con efectos generativos en tiempo real sea lo normal.',
    },
    decisionProfile: 'Máxima potencia, batería récord y 512 GB nuevos',
    decisionSummary:
      'Elige la OnePlus Pad 4 (~$16,004 MXN) si buscas la mejor inversión a largo plazo (7 a 8 años), la batería más duradera de la comparativa, máxima velocidad en toda la suite ArtCraft (PhotoCraft, VectorCraft, InDesignCraft, ProCraft), PDFCraft y Drift, prefieres un equipo nuevo con 512 GB y no te molesta pedir el lápiz o teclado más baratos por AliExpress (llegan en un promedio de 11 días) según los vayas necesitando.',
    imageSrc: '/assets/aistudio/imagen_cf774b5d.png',
    imageAlt: 'OnePlus Pad 4 color verde 12+512GB con Snapdragon 8 Elite Gen 5 y batería de 13,380 mAh',
    mediaSlotLabel: 'Foto oficial · OnePlus Pad 4 Verde',
  },
  {
    id: 'pad3',
    rank: '2.º Lugar',
    rankSubtitle: 'Gran equilibrio',
    name: 'OnePlus Pad 3',
    condition: 'Seminueva / usada en buen estado · 256 GB',
    storage: '256 GB',
    priceDisplay: '~$14,000 MXN',
    priceShort: '~$14,000',
    screenSize: '13.2"',
    aspectRatio: '7:5',
    resolution: 'LTPS 3.4K (3392 × 2400)',
    refreshRate: '144 Hz',
    screenSummary: '13.2" LTPS 3.4K a 144 Hz',
    screenDetail: 'Mismo tamaño amplio 7:5 y fluidez visual que la Pad 4.',
    processor: 'Snapdragon 8 Elite',
    ram: '12 GB RAM',
    chipDetail: 'Arquitectura de escritorio Oryon · Salto histórico en potencia y gráficos',
    displayPort: 'Sí · USB-C 3.2 con DisplayPort',
    accessories:
      'Funda plegable (Folio Case) + Lápiz + Cargador (sin teclado; si lo necesitas, se consigue mucho más barato por AliExpress y llega en ~11 días)',
    accessoriesShort: 'Folio Case + Lápiz + Cargador 80W',
    finishColor: 'Gris Grafito',
    finishHex: '#2B2F36',
    accentHex: '#4E5B6E',
    suitePoints: [
      {
        title: 'Procesador Snapdragon 8 Elite (arquitectura Oryon)',
        description:
          'Conserva prácticamente toda la fluidez de la Pad 4. En Drift renderiza clips con agilidad, en los módulos de ArtCraft (PhotoCraft, VectorCraft, InDesignCraft y ProCraft) mueve pinceles, capas y diseños sin tirones y en PDFCraft o NoteCraft todo responde al instante.',
      },
      {
        title: 'Mismo panel 13.2" 7:5 a 144 Hz + Open Canvas + Funda y Lápiz incluidos',
        description:
          'Disfrutas el mismo espacio gigante tipo libro para leer en Moon+ Reader o disfrutar manga a doble página, estudiar con NotebookLM junto a tus PDFs, trabajar en OnlyOffice con Mozilla Firefox abierto al lado y alternar hasta 3 apps a tamaño real, pero ahorrando ~$2,000 MXN y con el lápiz listo desde el primer día.',
      },
    ],
    scores: {
      heavyApps: 9.0,
      heavyAppsNote:
        'Snapdragon 8 Elite: renderizado veloz en Drift y cero retraso al diseñar, editar o dibujar.',
      multitasking: 9.3,
      multitaskingNote:
        'Mismo panel 13.2" (7:5) y Open Canvas para deslizar hasta 3 apps a tamaño real sin comprimir texto.',
      projector: 9.2,
      projectorNote:
        'DisplayPort nativo directo a proyectores o monitores controlando todo con el lápiz incluido.',
      global: 9.2,
    },
    longevity: {
      years: '6 a 7 años de vigencia',
      until: 'Hasta 2032–2033',
      barPercent: 86,
      whyItLasts:
        'Fue el primer chip móvil de Qualcomm en dejar atrás los núcleos tradicionales para adoptar la arquitectura de escritorio Oryon, logrando un salto histórico en potencia y gráficos.',
      whenItAges:
        'Moverá sin problema Drift y proyectos complejos en toda la suite ArtCraft (PhotoCraft, VectorCraft, InDesignCraft, ProCraft) durante toda esta década. Su techo llegará alrededor de 2032, cuando los nuevos chips de 2 nanómetros o menos dupliquen la eficiencia energética y la carga de IA local.',
    },
    decisionProfile: 'Misma pantalla 13.2" ahorrando ~$2,000 MXN con lápiz y funda',
    decisionSummary:
      'Elige la OnePlus Pad 3 (~$14,000 MXN seminueva) si quieres casi la misma experiencia gigante y fluida de la Pad 4 (misma pantalla 13.2" 7:5 y excelente potencia para 6 a 7 años), pero prefieres ahorrar unos $2,000 pesos y recibirla lista con funda y lápiz incluidos (y si luego quieres teclado, lo consigues mucho más barato en AliExpress con entrega promedio de 11 días).',
    imageSrc: '/assets/aistudio/imagen_ef7c8c36.png',
    imageAlt: 'OnePlus Pad 3 gris grafito con procesador Snapdragon 8 Elite',
    mediaSlotLabel: 'Foto oficial · OnePlus Pad 3',
  },
  {
    id: 'yoga',
    rank: '3.º Lugar',
    rankSubtitle: 'Brilla en proyector',
    name: 'Lenovo Yoga Tab Plus',
    condition: 'Nueva · 256 GB · Todo incluido',
    storage: '256 GB',
    priceDisplay: '~$13,000 MXN / ~$16,118 MXN',
    priceShort: '~$13,000',
    priceSecondary: 'Distribuidores (~$13,000) · Tienda oficial Lenovo (~$16,118)',
    screenSize: '12.7"',
    aspectRatio: '16:10',
    resolution: 'LTPS 3K (2944 × 1840)',
    refreshRate: '144 Hz',
    screenSummary: '12.7" LTPS 3K a 144 Hz',
    screenDetail: 'Pantalla más alargada 16:10, ideal para video y modo escritorio.',
    processor: 'Snapdragon 8 Gen 3',
    ram: '16 GB RAM',
    chipDetail: 'La mayor memoria RAM de las tres (16 GB) + modo escritorio PC Mode',
    displayPort: 'Sí · USB-C 3.2 con DisplayPort + PC Mode',
    accessories: 'Todo incluido: Teclado magnético 2 en 1 + Lápiz háptico Tab Pen Pro',
    accessoriesShort: 'Teclado 2 en 1 + Tab Pen Pro incluidos',
    finishColor: 'Turquesa / Gris Metálico',
    finishHex: '#253D47',
    accentHex: '#2F7D8C',
    suitePoints: [
      {
        title: '16 GB de RAM + Teclado magnético 2 en 1 y Lápiz háptico Tab Pen Pro incluidos',
        description:
          'Es la que más memoria RAM tiene de las tres. Eso significa que puedes tener abiertas decenas de pestañas en Mozilla Firefox, varios documentos en OnlyOffice, libros en Moon+ Reader, proyectos de InDesignCraft y apuntes en PDFCraft cambiando entre ellos sin que nada se recargue. Y lo mejor: abres la caja y ya tienes teclado y lápiz profesional para usar toda la suite desde el minuto uno.',
      },
      {
        title: 'PC Mode al conectarla por DisplayPort',
        description:
          'Cuando la enchufas a un monitor o proyector, transforma la pantalla externa en un escritorio completo estilo laptop con barra de tareas y puntero, donde OnlyOffice, Mozilla, VectorCraft y tus presentaciones se manejan igual que en una computadora tradicional.',
      },
      {
        title: 'El único compromiso real (sin drama)',
        description:
          'Su procesador Snapdragon 8 Gen 3 (dos generaciones menor) solo se nota cuando le exiges al límite —tarda un poco más al exportar video o procesar IA en Drift o mover archivos muy pesados en PhotoCraft y ProCraft—, y su pantalla 16:10 (más alargada) ofrece un poco menos de altura al partir la pantalla en vertical para leer en Moon+ Reader y anotar en NoteCraft al mismo tiempo. Para oficina, lectura, infografías rápidas y proyector, sigue siendo comodísima.',
      },
    ],
    scores: {
      heavyApps: 8.0,
      heavyAppsNote:
        'Sus 16 GB de RAM evitan recargas en Mozilla, OnlyOffice o InDesignCraft, aunque el Snapdragon 8 Gen 3 tarda más en Drift y lienzos pesados de PhotoCraft/ProCraft.',
      multitasking: 8.2,
      multitaskingNote:
        'Panel 12.7" (16:10) más estrecho en vertical al dividir apps; ventanas flotantes más tradicionales en modo tablet.',
      projector: 9.6,
      projectorNote:
        'Su punto más fuerte: activa PC Mode al conectar monitor/proyector con escritorio completo, barra de tareas y puntero.',
      global: 8.6,
    },
    longevity: {
      years: '5 a 6 años de vigencia',
      until: 'Hasta 2031–2032',
      barPercent: 72,
      whyItLasts:
        'Aunque es un procesador muy capaz (y sus 16 GB de RAM le dan un colchón enorme para que el sistema nunca se sature por falta de memoria), pertenece a la generación anterior a Oryon.',
      whenItAges:
        'Para leer, editar documentos, hacer infografías y presentar diapositivas seguirá funcionando perfecto incluso después de 2032. Sin embargo, al exportar video en Drift o procesar fotografías y lienzos muy pesados en PhotoCraft y ProCraft, notarás hacia 2031 que tarda el doble o el triple que las tablets de esa época.',
    },
    decisionProfile: 'Caja completa con teclado + lápiz y PC Mode en proyector',
    decisionSummary:
      'Elige la Lenovo Yoga Tab Plus (~$13,000 MXN en mercado / ~$16,118 MXN tienda oficial) si quieres abrir la caja y tener absolutamente todo incluido (teclado 2 en 1 + lápiz háptico) sin gastar un peso extra en accesorios, o si la mayor parte del tiempo la vas a conectar a un monitor o proyector para trabajar en su PC Mode como si fuera una laptop.',
    imageSrc: '/assets/aistudio/imagen_2c39df99.png',
    imageAlt: 'Lenovo Yoga Tab Plus 12.7 pulgadas 3K con 16 GB de RAM, teclado 2 en 1 y Lenovo Tab Pen Pro',
    mediaSlotLabel: 'Foto oficial · Lenovo Yoga Tab Plus Combo',
  },
];

export const ALIEXPRESS_ACCESSORIES_TIP = {
  title: 'Tip clave sobre accesorios faltantes (teclados y lápices)',
  body: 'No descartes la OnePlus Pad 4 ni la OnePlus Pad 3 solo porque su caja no traiga teclado o lápiz: las piezas faltantes de estos combos —como teclados magnéticos, fundas y lápices compatibles u originales— se pueden conseguir mucho más baratos por AliExpress y llegan en un promedio de 11 días a México.',
};

export const ECOSYSTEM_MEDIA = {
  macbookSideBySide: {
    src: '/assets/aistudio/imagen_2523a5ad.png',
    alt: 'Tablet 13.2 pulgadas proporción 7:5 con teclado magnético comparada lado a lado con una MacBook',
    caption: 'Escala real en escritorio: una tablet 13.2" (7:5) con teclado ofrece prácticamente la misma altura de lectura y trabajo que tu MacBook.',
  },
  secondScreenStylus: {
    src: '/assets/aistudio/imagen_7383821d.png',
    alt: 'Laptop trabajando en espejo y extensión con una tablet Android y su lápiz digital sobre el mismo lienzo creativo',
    caption: 'Flujo real de doble pantalla y lápiz directo: extiende tu MacBook o dibuja sobre tus apps de escritorio con Moonlight y Weylus.',
  },
};

export const SUITE_APPS: SuiteApp[] = [
  {
    id: 'pdfcraft',
    name: 'PDFCraft',
    category: 'documentos',
    replaces: 'Reemplaza a Adobe Acrobat Pro',
    tagline: 'Gratis, sin suscripciones y construido con motor en Rust',
    description:
      'Olvídate de pagar mensualidades solo para editar un PDF. PDFCraft funciona 100% sin internet (cero cuentas, cero rastreo) y abre documentos pesados en un parpadeo. Trae vista de dos páginas abiertas como libro, modo lectura adaptable y modo noche para no cansar la vista.',
    highlights: [
      'Subrayar, dibujar a mano con el lápiz y pegar notas adhesivas',
      'Editar texto e imágenes directamente dentro del PDF',
      'Llenar y firmar formularios, unir, dividir, comprimir y proteger con contraseña',
      'Lectura del documento en voz alta — todo lo que Adobe cobra mes tras mes, aquí es tuyo gratis',
    ],
    media: [
      {
        src: '/assets/aistudio/imagen_730fbf71.png',
        alt: 'Interfaz real de PDFCraft construido en Rust con herramientas de edición, firma y comentarios',
        caption: 'PDFCraft real en acción: interfaz limpia, herramientas de edición/firma y comentarios sin cuentas ni telemetría.',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'artcraft',
    name: 'La suite creativa ArtCraft',
    category: 'creatividad',
    replaces: 'Rival libre de Adobe Creative Cloud, Canva y Procreate',
    tagline: 'Todo un ecosistema creativo construido desde cero en Rust',
    description:
      'Mucha gente cree que ArtCraft es solo una app para dibujar, pero en realidad es todo un ecosistema creativo construido desde cero en Rust, pensado para sustituir programas caros sin atarte a suscripciones:',
    highlights: [
      'Cuatro módulos especializados con motor propio en Rust y aceleración GPU',
      'Cero rentas mensuales ni archivos secuestrados en la nube',
    ],
    media: [
      {
        src: '/assets/aistudio/imagen_635fc76a.png',
        alt: 'Ecosistema Craft Suite con 7 herramientas creativas gratuitas sin suscripción',
        caption: 'Ecosistema Craft Suite: 7 herramientas creativas gratuitas, sin suscripciones.',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/imagen_dbdaba21.png',
        alt: 'Entorno profesional de edición fotográfica por capas estilo PhotoCraft',
        caption: 'PhotoCraft: edición fotográfica por capas, máscaras y efectos de nivel escritorio.',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/imagen_2ca61823.png',
        alt: 'Lienzo de diseño vectorial y maquetación con mesas de trabajo y auto-layout estilo VectorCraft e InDesignCraft',
        caption: 'VectorCraft e InDesignCraft: diseño vectorial, pantallas, diagramas e infografías con precisión profesional.',
        aspect: 'landscape',
      },
    ],
    subModules: [
      {
        name: 'PhotoCraft',
        replaces: 'Equivalente libre a Photoshop',
        description: 'Edición y retoque fotográfico profesional de alto nivel.',
      },
      {
        name: 'VectorCraft',
        replaces: 'Equivalente libre a Illustrator',
        description:
          'Diseño vectorial para crear logotipos, diagramas, íconos e ilustraciones que puedes ampliar al tamaño que quieras sin que pierdan nitidez.',
      },
      {
        name: 'InDesignCraft',
        replaces: 'Maquetación ágil al estilo Canva',
        description:
          'Ideal para armar infografías, pósters, reportes visuales y material de presentación de forma rápida y sin complicarte la vida.',
      },
      {
        name: 'ProCraft',
        replaces: 'Alternativa libre a Procreate',
        description:
          'Estudio completo de dibujo e ilustración digital con motor propio en Rust y aceleración GPU, pinceles sensibles a la presión del lápiz, capas, guías de simetría, transformaciones avanzadas e incluso animación y pintura 3D.',
      },
    ],
    roadmapNote:
      'Estado actual y hoja de ruta (2027): Toda la suite creativa de ArtCraft está en desarrollo activo: ya existen versiones beta en producción instaladas y funcionando en muchos dispositivos Android, y el ecosistema completo seguirá llegando tanto directo por navegador como en aplicaciones nativas para Android a lo largo de 2027. Invertir hoy en una tablet potente te deja preparado desde ahora para aprovechar toda esa ola conforme madure.',
  },
  {
    id: 'drift',
    name: 'Drift',
    category: 'creatividad',
    replaces: 'Jubila a CapCut y las marcas de agua',
    tagline: 'Código abierto (GPLv3) · MacBook M1 + tablet Android',
    description:
      'De código abierto (GPLv3), cero suscripciones, cero cuentas obligatorias y cero marcas de agua. Funciona tanto en tu MacBook M1 como en tu tablet Android (los proyectos viajan de un equipo al otro). Tiene línea de tiempo multipista (video, audio, texto y formas), fotogramas clave y deshacer infinito.',
    highlights: [
      'IA funcionando directo en el chip de tu equipo sin subir tu video a ningún servidor',
      'Subtítulos automáticos con tecnología Whisper de forma local',
      'Recorte automático de sujetos o fondos, pantalla verde (chroma) y limpieza de audio',
    ],
  },
  {
    id: 'moonreader',
    name: 'Moon+ Reader',
    category: 'lectura',
    replaces: 'A años luz de Apple Books o Kindle',
    tagline: 'Tu estudio personal de lectura en EPUB, PDF y decenas de formatos',
    description:
      'Lee libros en EPUB, PDF y decenas de formatos ajustando hasta el último milímetro de tipografía, márgenes, interlineado y modos oscuros suaves para leer de noche.',
    highlights: [
      'Subrayado en múltiples colores y notas al margen',
      'Exporta todos tus subrayados listos para repasar',
      'Sincroniza automáticamente la página exacta entre dispositivos',
    ],
    media: [
      {
        src: '/assets/aistudio/imagen_e2b6104a.png',
        alt: 'Animación realista de paso de página tipo libro físico en Moon+ Reader sobre tablet',
        caption: 'Moon+ Reader en una tablet real: sensación y paso de página idénticos a un libro de papel.',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'manga-anime',
    name: 'Manga y Anime sin límites en Android',
    category: 'lectura',
    replaces: 'Mucho más económico y compatible que en iPadOS',
    tagline: 'Lectores abiertos .cbz/.cbr + VLC y mpv sin conversiones',
    description:
      'Si te gusta leer manga o ver anime, Android es el paraíso frente a las trabas de iPadOS. Puedes usar lectores abiertos y súper cómodos para cómics y manga (archivos .cbz/.cbr y apps de comunidad que Apple suele bloquear en su tienda), disfrutando cada trazo y diálogo en pantalla grande sin tener que hacer zoom a cada viñeta.',
    highlights: [
      'Lectura a doble página espectacular en pantallas 13.2" 7:5',
      'Reproductores universales gratuitos como VLC o mpv abren cualquier formato de video y subtítulos avanzados al instante, sin convertir archivos',
    ],
    media: [
      {
        src: '/assets/aistudio/imagen_53682900.png',
        alt: 'Biblioteca visual de cómics y manga organizada por carpetas en una tablet Android de pantalla grande',
        caption: 'Tu biblioteca local de cómics y manga (.cbz/.cbr) ordenada por sagas en una pantalla gigante sin trabas de la App Store.',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'onlyoffice',
    name: 'OnlyOffice',
    category: 'documentos',
    replaces: 'Mejor que Microsoft Office en tablet y 100% compatible',
    tagline: 'Abierto, gratis y con formato nativo OOXML (.docx, .xlsx, .pptx)',
    description:
      'Aquí hay un dato que sorprende a cualquiera: en tablets de más de 10.1 pulgadas, Microsoft Office bloquea la edición si no pagas suscripción mensual de Microsoft 365, y Apple Pages ni siquiera tiene aplicación para Android. OnlyOffice te da una suite de escritorio real y gratuita tanto en tu MacBook M1 como en tu tablet Android.',
    highlights: [
      'Usa de forma nativa el mismo formato estándar OOXML (.docx, .xlsx y .pptx) de Microsoft — no hace “traducciones” improvisadas',
      'Tus tablas, gráficas, márgenes, fuentes, comentarios y diapositivas se ven idénticos cuando los abre tu jefe o un cliente en Word, Excel o PowerPoint',
      'Interfaz completa estilo escritorio con pestañas, control de cambios, colaboración, tablas dinámicas y cero anuncios ni bloqueos por tamaño de pantalla',
    ],
    reassuranceNote: {
      title: '¿Miedo a que descuadre tus documentos o te deje mal parado?',
      body: 'Con OnlyOffice ese miedo desaparece. A diferencia de alternativas viejas que convertían archivos y movían los márgenes al enviarlos, OnlyOffice trabaja directamente sobre el estándar de Microsoft (.docx, .xlsx, .pptx). Si abres un reporte complejo hecho en Word o Excel, lo editas en la tablet y se lo regresas a alguien con Microsoft Office, llega impecable, con cada tabla, gráfica y fuente en su sitio exacto.',
    },
    media: [
      {
        src: '/assets/aistudio/imagen_f5d9b0d8.png',
        alt: 'OnlyOffice Document Editor en tablet y teléfono mostrando barra completa estilo escritorio editando un archivo .docx',
        caption: 'Barra completa estilo escritorio (Inicio, Insertar, Diseño, Referencias, Revisión y Colaboración) editando archivos .docx reales gratis.',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/imagen_35bd8807.png',
        alt: 'Documento profesional con tablas, gráficas de barras y listas perfectamente maquetadas en OnlyOffice sobre tablet',
        caption: 'Tablas, gráficas y tipografía intactas al abrir o compartir con cualquier persona que use Microsoft Word o Excel.',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'firefox',
    name: 'Mozilla Firefox',
    category: 'productividad',
    replaces: 'El navegador con superpoderes que Apple bloquea en iPad',
    tagline: 'Motor real + extensiones de escritorio como uBlock Origin',
    description:
      'En un iPad, Apple obliga a todos los navegadores a usar el motor limitado de Safari. En Android, Firefox te deja instalar extensiones reales de escritorio y navegar sin ataduras.',
    highlights: [
      'Extensiones reales como uBlock Origin para navegar y ver videos sin anuncios invasivos ni rastreadores',
      'Modo escritorio permanente para ver páginas completas como en tu Mac',
      'Sincroniza pestañas abiertas, marcadores y contraseñas directo con Firefox en tu MacBook M1',
    ],
  },
  {
    id: 'notecraft',
    name: 'NoteCraft',
    category: 'productividad',
    replaces: 'El reemplazo libre, rápido y abierto de Microsoft OneNote',
    tagline: 'Escrito en Rust · Tus notas son archivos reales sin cuentas ni candados',
    description:
      'En lugar de depender de OneNote —que encierra todos tus apuntes en archivos binarios imposibles de abrir fuera de Microsoft—, NoteCraft te da esa misma interfaz morada familiar con cinta estilo Office, cuadernos y secciones de colores, pero construida desde cero en Rust para que tus apuntes sean realmente tuyos para siempre.',
    highlights: [
      'Motor nativo en Rust acelerado por GPU (egui): sin Electron, sin navegador pesado oculto y sin bases de datos cerradas',
      'Sincroniza tus cuadernos con Syncthing, Dropbox, OneDrive o iCloud sin crear cuentas ni pasar por servidores de terceros',
    ],
    featurePillars: [
      {
        title: 'Tus notas son archivos reales',
        description:
          'Cada cuaderno es una carpeta normal y cada página es un archivo index.html o index.md con sus imágenes justo al lado. Puedes abrirlos en cualquier editor, buscarlos, respaldarlos o incluso borrar la app sin perder jamás tus apuntes.',
      },
      {
        title: 'Transparencia total por dentro',
        description:
          'Mientras una sección de OneNote es un archivo binario cerrado lleno de código ilegible, la vista de código fuente de NoteCraft te muestra cada archivo que pertenece a tu página (texto, dibujos e imágenes) para que compruebes exactamente qué contiene.',
      },
      {
        title: 'Tú eliges cómo sincronizar',
        description:
          'Solo coloca tu cuaderno dentro de la carpeta que ya sincronizan Syncthing, OneDrive, Dropbox o iCloud. No existe ningún servidor de NoteCraft ni te exige crear una cuenta.',
      },
      {
        title: 'Sin límite de profundidad',
        description:
          'Otras apps limitan las subpáginas a 2 o 3 niveles por culpa de su formato cerrado. En NoteCraft cada página es una carpeta, así que puedes anidar tantos niveles de subpáginas como necesites.',
      },
      {
        title: 'Interfaz familiar al instante',
        description:
          'Mantiene la cinta de herramientas estilo Office, pantalla de Archivo, cuadernos y secciones con colores, etiquetas, casillas de tareas pendientes y escritura directa sobre la página. Nada raro que aprender.',
      },
      {
        title: 'Rápido y ligerísimo (Rust + GPU)',
        description:
          'Un solo programa nativo en Rust ejecutándose directo en la GPU mediante egui. Sin Electron, sin motores de navegador devorando memoria RAM y sin bases de datos pesadas.',
      },
      {
        title: 'Automatizable y listo para IA local (MCP)',
        description:
          'Cada acción tiene un comando identificable compartido entre la ventana, la línea de comandos y un servidor MCP local, permitiendo que un asistente trabaje con tus notas sin subirlas a ninguna nube.',
      },
      {
        title: 'Honestidad total en desarrollo',
        description:
          'Todo lo que sigue pendiente está documentado abiertamente en su hoja de ruta (ROADMAP.md y docs/gaps.md). Cuando una función todavía no existe, la app te lo dice sin rodeos.',
      },
    ],
    media: [
      {
        src: '/assets/aistudio/imagen_9b687f8d.png',
        alt: 'Interfaz morada de NoteCraft con cinta estilo Office, listas de tareas, tablas, ecuaciones matemáticas y archivos Markdown/HTML',
        caption: 'Interfaz familiar de NoteCraft: cinta estilo Office, listas de tareas, tablas, ecuaciones matemáticas y formatos abiertos (HTML y Markdown).',
        aspect: 'landscape',
      },
      {
        src: '/assets/aistudio/imagen_35bd7909.png',
        alt: 'NoteCraft mostrando anidación ilimitada de subpáginas (Nivel 1 al 6), diagramas y tablas en interfaz morada',
        caption: 'Anidación sin límite de niveles (Nivel 1, 2, 3, 4, 5…), tablas y diagramas guardados como carpetas limpias en tu equipo.',
        aspect: 'landscape',
      },
    ],
    link: {
      label: 'Ver proyecto NoteCraft en GitHub',
      href: 'https://github.com/AlienTechSoftware/notecraft',
    },
  },
  {
    id: 'gemini-notebooklm',
    name: 'Gemini y NotebookLM (Gemini Notebooks)',
    category: 'productividad',
    replaces: 'Consultas rápidas y tu libreta inteligente de estudios diarios',
    tagline: 'Convierte tus propios materiales en lecciones diarias paso a paso',
    description:
      'En Android tienes a Gemini integrado de forma natural para resolver dudas al vuelo mientras lees o trabajas, y junto con NotebookLM (Gemini Notebooks) conviertes tu tablet en una app que te enseña a seguir estudiando y a crear lecciones de aprendizaje todos los días sobre temas nuevos.',
    highlights: [
      'Carga tus propios materiales: apuntes de idiomas, documentos médicos complejos o investigaciones (research)',
      'Genera resúmenes claros, guías paso a paso y preguntas de repaso a partir de tus fuentes para dominar cualquier tema a tu ritmo',
    ],
  },
];

export const ANDROID_REASONS: AndroidReason[] = [
  {
    index: '01',
    title: 'Permisos y control real en tus manos',
    description:
      'En Android, tú mandas en tu tablet. Puedes probar versiones beta en producción, instalar software libre directo desde GitHub, F-Droid u Obtainium (como ArtCraft, PDFCraft, Drift o NoteCraft) sin pedirle permiso a nadie. En un iPad, si Apple no aprueba la app en su única tienda, simplemente no existe para ti.',
  },
  {
    index: '02',
    title: 'Sin peajes ni licencias abusivas para los creadores',
    description:
      'Apple cobra licencias anuales obligatorias a cada desarrollador solo por mantener sus apps en la App Store, exige comisiones altas y pone barreras técnicas que ahuyentan a los proyectos gratuitos y comunitarios. En Android, los creadores de software libre publican y distribuyen su trabajo directamente, sin pagar impuestos por regalar herramientas útiles.',
  },
  {
    index: '03',
    title: 'Adiós a los cacicazgos de aprobación',
    description:
      'Si a Apple no le gusta una función, teme que compita con un servicio suyo o decide frenar una actualización, puede rechazar la app o congelarla semanas. En Android no hay un portero único decidiendo qué herramientas mereces usar.',
  },
  {
    index: '04',
    title: 'Sin preferencias hacia ciertas compañías grandes',
    description:
      'En el mundo Apple, los gigantes comerciales reciben excepciones y acceso especial mientras a los desarrolladores independientes se les ata de manos (por ejemplo, obligando a todos los navegadores del iPad a usar el motor limitado de Safari y bloqueando extensiones como uBlock Origin). En Android, cualquier desarrollador independiente tiene acceso limpio a la potencia del procesador y la pantalla de tu tablet para entregarte mejoras cada semana sin intermediarios.',
  },
];

export const ECOSYSTEM_BRIDGES: EcosystemBridge[] = [
  {
    id: 'localsend',
    index: '01',
    title: 'Pasa archivos gigantes al instante, tipo AirDrop pero sin muros',
    subtitle: 'LocalSend',
    tools: 'Wi-Fi local · Sin internet · Sin límite de tamaño',
    whatIsIt:
      'Una app gratuita y de código abierto que instalas en tu MacBook M1 y en tu tablet Android (y si quieres, también en un iPhone o una PC). Funciona igual que AirDrop, pero sin muros entre marcas.',
    wowMoment:
      'Imagina que grabaste un video pesado de 2 GB para editar en Drift o tienes un libro PDF de 300 páginas. En lugar de sufrir enviándotelo por WhatsApp (que destruye la calidad) o subiéndolo a una nube lenta, abres LocalSend, tocas el archivo y viaja directo de tu MacBook M1 a tu tablet por el Wi-Fi de tu casa en segundos — sin internet, sin cuentas, sin perder un solo píxel de calidad y sin límite de tamaño.',
    demoType: 'localsend',
  },
  {
    id: 'syncthing',
    index: '02',
    title: 'Tu propia “nube privada” gratuita de capacidad ilimitada',
    subtitle: 'Syncthing',
    tools: '$0 al mes · Puente privado MacBook M1 ↔ Tablet',
    whatIsIt:
      'Un programa libre de sincronización directa entre tus propios equipos. No sube tus documentos a servidores de Apple (iCloud) ni de Google (Drive): crea un puente privado entre una carpeta de tu MacBook M1 y una carpeta de tu tablet Android usando tu Wi-Fi.',
    wowMoment:
      'Cuesta $0 al mes y tu límite de espacio es simplemente el disco duro de tu propia computadora. Se configura una sola vez y trabaja en silencio:',
    bullets: [
      {
        label: 'Trabaja donde quieras',
        text: 'En la sala o en un café, subrayas un libro en Moon+ Reader, rayas un documento en PDFCraft, trabajas un diseño, foto o vector en la suite ArtCraft (PhotoCraft, VectorCraft, InDesignCraft o ProCraft), editas una presentación en OnlyOffice o avanzas un corte en Drift.',
      },
      {
        label: 'Actualizado al llegar al escritorio',
        text: 'Cuando llegas a tu escritorio y abres tu MacBook M1, ese archivo ya está ahí, idéntico y actualizado en tu carpeta sin haber tocado un solo botón ni pasado por servidores ajenos.',
      },
      {
        label: 'Continuidad total con NoteCraft y Firefox',
        text: 'Como tus cuadernos de NoteCraft son carpetas con archivos reales, Syncthing los mantiene idénticos entre tu tablet y tu MacBook M1 al instante, igual que tus pestañas de Mozilla Firefox.',
      },
    ],
    demoType: 'syncthing',
  },
  {
    id: 'second-screen',
    index: '03',
    title: 'Tu tablet como segunda pantalla táctil para tu MacBook M1',
    subtitle: 'DeskPad + Sunshine/Moonlight · Weylus · scrcpy',
    tools: 'Hasta 144 Hz inalámbrico · Entrada de lápiz · Latencia cero',
    summary:
      'Cuando la pantalla de 13 pulgadas de tu MacBook M1 se queda corta fuera de casa, el software libre te da varias formas de ampliar tu espacio de trabajo sin pagar ni un peso (igualando o superando a Sidecar de Apple):',
    bullets: [
      {
        label: 'Segunda pantalla inalámbrica sin lag (hasta 144 Hz) en Mac M1 — DeskPad + Sunshine + Moonlight',
        text: 'En tu MacBook M1 instalas DeskPad (utilidad open-source que crea una pantalla virtual extra dentro de macOS) junto con Sunshine (servidor libre optimizado para Apple Silicon que usa el chip de video de tu M1). En la tablet abres Moonlight. Como nació para transmitir videojuegos en tiempo real, extiendes el escritorio de tu Mac hacia la tablet por Wi-Fi con una fluidez tan suave que ni notas que va sin cables.',
        media: {
          src: '/assets/aistudio/moonlight_5c908c8b.gif',
          alt: 'Demo animada de MacBook M1 usando DeskPad y Sunshine para extender la pantalla de forma inalámbrica hacia una tablet con Moonlight',
          caption: 'Demo en vivo: DeskPad + Sunshine en MacBook M1 transmitiendo directo a Moonlight en la tablet.',
          isGif: true,
        },
      },
      {
        label: 'Dibuja o firma directo en tu MacBook — Weylus',
        text: 'Weylus convierte la pantalla táctil y el lápiz de tu tablet en una entrada directa para tu Mac. Puedes dibujar, firmar contratos o hacer anotaciones sobre tus programas abiertos en la MacBook M1 como si tuvieras una tableta gráfica profesional conectada.',
        media: {
          src: '/assets/aistudio/weylus_ed5ec2ed.gif',
          alt: 'Demo animada de Weylus dibujando con lápiz sobre una tablet Android y reflejando el trazo en tiempo real en una MacBook M1',
          caption: 'Demo en vivo: Weylus convierte tu tablet y lápiz en tableta gráfica directa para tu MacBook M1.',
          isGif: true,
        },
      },
      {
        label: 'Controla tu tablet desde el teclado del Mac por cable — scrcpy',
        text: 'Conectas la tablet a tu MacBook M1 con un cable USB-C, abres scrcpy y la pantalla de tu tablet aparece en una ventana dentro de tu Mac con latencia cero. Respondes mensajes, copias textos o arrastras archivos usando el teclado y trackpad de tu MacBook sin soltar la computadora.',
        media: {
          src: '/assets/aistudio/scrcpy_b856bcba.gif',
          alt: 'Demo animada de scrcpy mostrando la pantalla de la tablet Android dentro de una ventana de la MacBook M1 conectada por cable USB-C',
          caption: 'Demo en vivo: scrcpy proyecta y controla tu tablet dentro de tu MacBook M1 con latencia cero por USB-C.',
          isGif: true,
        },
      },
      {
        label: 'La prueba de que el software libre vuela más rápido que Apple — Rubylight',
        text: 'Basta mirar el proyecto abierto Rubylight en GitHub para entender el ritmo imparable de esta comunidad. Nacido como una evolución moderna de Sunshine y Apollo y escrito en Rust, Rubylight automatiza pantallas virtuales con la proporción exacta de cada tablet sin desacomodar tu monitor principal, recorta aún más la latencia, añade HDR y portapapeles compartido y trabaja con clientes como Moonlight, Artemis y Nightjar. Aunque hoy brilla sobre todo en PCs con Windows (tarjetas AMD o NVIDIA), demuestra mejor que nadie que mientras una marca cerrada tarda años en liberar una mejora para su “ecosistema”, el software libre la inventa, la perfecciona y la regala en meses.',
        link: {
          label: 'Ver proyecto Rubylight en GitHub',
          href: 'https://github.com/RamazanKara/Rubylight',
        },
      },
    ],
    demoType: 'display',
  },
  {
    id: 'clipboard-macro',
    index: '04',
    title: 'Portapapeles compartido y tu propio “Stream Deck” en MacBook M1',
    subtitle: 'KDE Connect · Macro Deck',
    tools: 'Nativo en Apple Silicon · Botonera táctil personalizada',
    bullets: [
      {
        label: 'KDE Connect (con versión nativa para Mac M1)',
        text: 'El pegamento invisible de tu escritorio. Copias un texto o enlace en tu MacBook M1 y lo pegas directo en la tablet (o viceversa), mandas páginas web de un navegador al otro con un toque, ves cuánta batería le queda a la tablet desde la barra del Mac y conviertes la tablet en control remoto para tus presentaciones.',
      },
      {
        label: 'Macro Deck (compatible con macOS + Android)',
        text: 'Si editas video en Drift, das clases o haces videollamadas en tu MacBook, Macro Deck transforma tu tablet en una botonera táctil personalizable —sin gastar ~$5,000 MXN en un Stream Deck físico—. Pones botones grandes para cortar clips, silenciar el micrófono, abrir carpetas o lanzar atajos complejos en tu Mac con un solo toque.',
        media: {
          src: '/assets/aistudio/imagen_c9ee0939.png',
          alt: 'Tablet sobre soporte funcionando como botonera táctil personalizable con Macro Deck',
          caption: 'Macro Deck real: convierte tu tablet en una controladora táctil de accesos directos, audio, edición y automatización sin gastar en un Stream Deck.',
        },
      },
    ],
    demoType: 'control',
  },
  {
    id: 'no-laptop',
    index: '05',
    title: 'Salir de casa sin cargar la laptop',
    subtitle: 'USB-C 3.2 con DisplayPort',
    tools: 'La mitad de peso · Proyector directo con un solo cable',
    summary:
      'El remate perfecto: el día que vas a dar una clase o presentar diapositivas, dejas la MacBook M1 en casa. Te llevas solo la tablet —que pesa la mitad—, la conectas directo al proyector o a la pantalla por su puerto USB-C con DisplayPort, y presentas como si llevaras una computadora completa mientras lees tus notas con toda calma.',
    demoType: 'projector',
  },
];

export const BATTERY_ROWS: BatteryRow[] = [
  {
    id: 'm1',
    device: 'MacBook Air M1',
    subtitle: 'Referente ARM sin ventilador',
    isReference: true,
    capacity: '~49.9 Wh',
    charging: 'Referente portátil sin ventilador',
    lightUse: '10 a 14 horas reales',
    lightHoursMax: 14,
    lightDetail: 'Hasta 15 h oficiales en web con brillo al 40–50%',
    heavyUse: '4 a 6 horas',
    heavyHoursMax: 6,
    heavyDetail: 'Renderizado 4K en Drift, videollamadas largas o carga sostenida sin ventilador',
    standby: '1% a 3% cada 24 h',
    standbyDaysVisual: 30,
    standbyShortLabel: '~30 días en reposo (1%–3% / 24 h)',
    standbyDetail: 'Cierras la tapa un fin de semana y amanece casi igual',
  },
  {
    id: 'pad4',
    device: 'OnePlus Pad 4',
    subtitle: 'Snapdragon 8 Elite Gen 5',
    capacity: '13,380 mAh',
    charging: 'Carga rápida 80W (0 a 100% en ~1 h 34 min)',
    lightUse: 'Hasta ~25 horas continuas',
    lightHoursMax: 25,
    lightDetail: 'En pruebas de Wi-Fi/video (2 a 2.5 días de jornada tranquila normal)',
    heavyUse: '7 a 8.5 horas continuas',
    heavyHoursMax: 8.5,
    heavyDetail: 'Renderizado de video en Drift, lienzos pesados o emuladores Android exigentes',
    standby: '1% a 2% por noche',
    standbyDaysVisual: 54,
    standbyShortLabel: 'Hasta 54 días oficiales (1%–2% / noche)',
    standbyDetail: 'Hasta 54 días oficiales en reposo; 3 a 5 días en uso moderado',
  },
  {
    id: 'pad3',
    device: 'OnePlus Pad 3',
    subtitle: 'Snapdragon 8 Elite',
    capacity: '12,140 mAh',
    charging: 'Carga rápida 80W (0 a 100% en ~1 h 30 min)',
    lightUse: '15 a 17+ horas de video',
    lightHoursMax: 17,
    lightDetail: '~10 a 11 h de productividad mixta tranquila todo el día',
    heavyUse: '5 a 6 horas continuas',
    heavyHoursMax: 6,
    heavyDetail: 'Renderizado en Drift, juegos 3D o emuladores avanzados a plena potencia',
    standby: 'Hasta 70 días oficiales',
    standbyDaysVisual: 70,
    standbyShortLabel: 'Hasta 70 días oficiales en reposo',
    standbyDetail: 'Aguanta semanas en espera sin hacer nada con drenaje mínimo',
  },
  {
    id: 'yoga',
    device: 'Lenovo Yoga Tab Plus',
    subtitle: 'Snapdragon 8 Gen 3',
    capacity: '10,200 mAh',
    charging: 'Carga rápida 45W (0 a 100% en ~2 h 15 min)',
    lightUse: '8 a 10 horas',
    lightHoursMax: 10,
    lightDetail: 'Lectura/ofimática tranquila con brillo moderado (~6 a 6.5 h a 144 Hz brillo alto)',
    heavyUse: '5 a 6 horas',
    heavyHoursMax: 6,
    heavyDetail: 'Renderizado en Drift o emuladores (pantalla 3K a 144 Hz sube consumo a 11–18 W)',
    standby: 'Consumo mínimo (~0.1–0.2 W)',
    standbyDaysVisual: 18,
    standbyShortLabel: 'Varios días / ~2–3 semanas (~0.1–0.2 W)',
    standbyDetail:
      'Aguanta varios días guardada sin drenarse sola; activar modo ahorro extiende todavía más el reposo',
  },
];

export const POWER_VS_M1_BENCHMARK: PowerVsM1Row[] = [
  {
    id: 'm1',
    device: 'MacBook Air M1',
    chip: 'Apple M1 (Referente ARM de escritorio)',
    isReference: true,
    rawPowerPercent: 86,
    unlockedUtilityPercent: 94,
    statusLabel: 'Referente abierto (macOS)',
    summary:
      'Tu punto de referencia: sistema completo donde puedes instalar software libre, editar video y correr cualquier herramienta sin permisos de tienda.',
  },
  {
    id: 'pad4',
    device: 'OnePlus Pad 4',
    chip: 'Snapdragon 8 Elite Gen 5 · 12 GB RAM',
    rawPowerPercent: 96,
    unlockedUtilityPercent: 96,
    statusLabel: 'Desbloqueada · Nivel compañero M1',
    summary:
      'Al estar desbloqueada en Android, iguala o supera a una M1 en varias cargas móviles: renderizado en Drift con IA local, suite ArtCraft/NoteCraft en Rust y emuladores avanzados sin frenos.',
  },
  {
    id: 'pad3',
    device: 'OnePlus Pad 3',
    chip: 'Snapdragon 8 Elite · 12 GB RAM',
    rawPowerPercent: 88,
    unlockedUtilityPercent: 92,
    statusLabel: 'Desbloqueada · Nivel compañero M1',
    summary:
      'Su arquitectura Oryon de escritorio la coloca muy cerca del desempeño real de tu MacBook M1 para editar en Drift, correr emuladores de consolas y multitarea libre de 3 apps.',
  },
  {
    id: 'yoga',
    device: 'Lenovo Yoga Tab Plus',
    chip: 'Snapdragon 8 Gen 3 · 16 GB RAM',
    rawPowerPercent: 76,
    unlockedUtilityPercent: 85,
    statusLabel: 'Desbloqueada · 16 GB RAM + PC Mode',
    summary:
      'Un peldaño abajo en fuerza bruta frente a Oryon, pero con 16 GB de RAM y libertad total para correr OnlyOffice, NoteCraft, emuladores y escritorio PC Mode en monitor.',
  },
  {
    id: 'ipad-pro',
    device: 'iPad Pro (Contraste)',
    chip: 'Chip Apple M4 (Potente en papel, frenado por iPadOS)',
    isLocked: true,
    rawPowerPercent: 100,
    unlockedUtilityPercent: 46,
    statusLabel: 'Limitado por software (iPadOS)',
    summary:
      'Aunque en papel presume más potencia bruta, en la práctica es menos funcional al mismo nivel: Apple bloquea navegadores con extensiones reales (uBlock), prohíbe compilar/ejecutar libremente emuladores avanzados con JIT, impide instalar apps libres fuera de su tienda (NoteCraft, ArtCraft beta) y jamás ha permitido desbloquear el sistema.',
  },
];

export const BATTERY_TAKEAWAYS = [
  {
    model: 'OnePlus Pad 4',
    headline: 'Supera incluso a tu MacBook Air M1 en autonomía bruta',
    body: 'Sus 13,380 mAh la convierten en un tanque de resistencia; puedes trabajar dos días seguidos fuera de casa o dejarla en tu mochila varios días con apenas 1%–2% de caída nocturna.',
  },
  {
    model: 'OnePlus Pad 3',
    headline: 'Iguala el ritmo de jornada completa del M1 y lidera en standby',
    body: 'Con 10 a 11 horas de trabajo activo, hasta 70 días oficiales en reposo y carga completa en hora y media, cubre sin estrés un día entero de clases, lectura o juntas.',
  },
  {
    model: 'Lenovo Yoga Tab Plus',
    headline: 'Rinde mejor como compañera de escritorio o proyector',
    body: 'Su batería de 10,200 mAh cumple bien una jornada moderada (~6 a 10 horas según brillo y exigencia) y mantiene un buen reposo, aunque si vas a exigirle renderizado en Drift o emuladores lejos de un enchufe todo el día, las dos OnePlus le sacan ventaja clara.',
  },
];
