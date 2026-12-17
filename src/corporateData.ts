export interface CorporateDocument {
  id: string;
  index: string;
  title: { en: string; es: string };
  client: string;
  year: string;
  docType: { en: string; es: string };
  specs: string;
  description: { en: string; es: string };
  cover: string;
  pages: string[];
  /** When true, pages are vertical slices of a continuous scrollable webpage */
  isContinuousScroll?: boolean;
  driveUrl: string;
}

export type AdFormat = '1:1' | '9:16' | '16:9';

export interface ProductAdAsset {
  id: string;
  title: { en: string; es: string };
  campaign: 'HONOR 600' | 'HONOR Magic8 Lite';
  series: { en: string; es: string };
  format: AdFormat;
  dimensions: string;
  formatLabel: { en: string; es: string };
  src: string;
  driveUrl: string;
}

export interface MotionAdAsset {
  id: string;
  capsuleId: 'battery' | 'waterproof';
  capsuleTitle: { en: string; es: string };
  campaign: string;
  format: AdFormat;
  formatLabel: { en: string; es: string };
  duration: string;
  videoSrc: string;
  posterSrc: string;
  driveUrl: string;
}

export const CORPORATE_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1gjNA_2cxEd3vUsaewBT8C66Ex30oZc9J?usp=sharing';

export const CORPORATE_DOCUMENTS: CorporateDocument[] = [
  {
    id: 'honor-600-webpage',
    index: '01',
    title: {
      en: 'HONOR 600 — Product Webpage',
      es: 'HONOR 600 — Página Web de Producto',
    },
    client: 'HONOR',
    year: '2026',
    docType: {
      en: 'Landing Page Design',
      es: 'Diseño Web Corporativo',
    },
    specs: '1920px · Full Scroll',
    description: {
      en: 'Full-length commercial product webpage designed for the HONOR 600 launch, articulating AI camera storytelling, hardware architecture, and conversion modules.',
      es: 'Página web comercial de producto diseñada para el lanzamiento de HONOR 600, integrando narrativa de cámara con IA, arquitectura de producto y módulos de conversión.',
    },
    cover: '/corporate/docs/honor-600-webpage-cover.jpg',
    pages: [
      '/corporate/docs/honor-600-webpage-s1.jpg',
      '/corporate/docs/honor-600-webpage-s2.jpg',
      '/corporate/docs/honor-600-webpage-s3.jpg',
      '/corporate/docs/honor-600-webpage-s4.jpg',
    ],
    isContinuousScroll: true,
    driveUrl: 'https://drive.google.com/file/d/1H2WRG0Da2Q5HEGmJYkYtZqCZ0_wzd2JG/view',
  },
  {
    id: 'honor-x8d-webpage',
    index: '02',
    title: {
      en: 'HONOR X8d — Product Webpage',
      es: 'HONOR X8d — Página Web de Producto',
    },
    client: 'HONOR',
    year: '2026',
    docType: {
      en: 'Landing Page Design',
      es: 'Diseño Web Corporativo',
    },
    specs: '1920px · Full Scroll',
    description: {
      en: 'End-to-end digital flagship page for HONOR X8d featuring modular feature breakdowns, clean technical hierarchy, and retail-ready visual communication.',
      es: 'Diseño integral de página web comercial para HONOR X8d con jerarquía técnica clara, desglose modular de atributos y enfoque orientado a ventas.',
    },
    cover: '/corporate/docs/honor-x8d-webpage-cover.jpg',
    pages: [
      '/corporate/docs/honor-x8d-webpage-s1.jpg',
      '/corporate/docs/honor-x8d-webpage-s2.jpg',
      '/corporate/docs/honor-x8d-webpage-s3.jpg',
    ],
    isContinuousScroll: true,
    driveUrl: 'https://drive.google.com/file/d/1KN7jl5B_Y-SM29X9_UvWwzxcnOIJlepk/view',
  },
  {
    id: 'lj-brochure-services',
    index: '03',
    title: {
      en: 'LJ Corporate Solutions — Services Deck',
      es: 'LJ Corporate Solutions — Brochure de Servicios',
    },
    client: 'LJ Corporate Solutions',
    year: '2025',
    docType: {
      en: 'Digital Sales Brochure',
      es: 'Brochure Digital de Ventas',
    },
    specs: '8 Slides · 16:9',
    description: {
      en: 'Eight-slide corporate services brochure structured for B2B presentations, presenting value propositions, service lines, and commercial credentials with crisp editorial pacing.',
      es: 'Brochure digital corporativo de ocho láminas estructurado para presentaciones B2B, exponiendo propuesta de valor, portafolio de servicios y credenciales comerciales.',
    },
    cover: '/corporate/docs/lj-brochure-services-p01.jpg',
    pages: [
      '/corporate/docs/lj-brochure-services-p01.jpg',
      '/corporate/docs/lj-brochure-services-p02.jpg',
      '/corporate/docs/lj-brochure-services-p03.jpg',
      '/corporate/docs/lj-brochure-services-p04.jpg',
      '/corporate/docs/lj-brochure-services-p05.jpg',
      '/corporate/docs/lj-brochure-services-p06.jpg',
      '/corporate/docs/lj-brochure-services-p07.jpg',
      '/corporate/docs/lj-brochure-services-p08.jpg',
    ],
    driveUrl: 'https://drive.google.com/file/d/1O8Bznfwd1U4m2xYvA9fqVBiSnbDu0aQn/view',
  },
  {
    id: 'lj-brochure-fisico',
    index: '04',
    title: {
      en: 'LJ Corporate Solutions — Print Brochure',
      es: 'LJ Corporate Solutions — Brochure Físico',
    },
    client: 'LJ Corporate Solutions',
    year: '2025',
    docType: {
      en: 'Print Sales Collateral',
      es: 'Pieza Impresa de Venta',
    },
    specs: '2 Spreads · Print',
    description: {
      en: 'Printed corporate foldout brochure designed for in-person commercial meetings and executive handoffs, balancing clean grid typography with structured service tables.',
      es: 'Brochure físico plegable diseñado para reuniones comerciales presenciales, equilibrando retícula editorial limpia con bloques claros de servicios corporativos.',
    },
    cover: '/corporate/docs/lj-brochure-fisico-p01.jpg',
    pages: [
      '/corporate/docs/lj-brochure-fisico-p01.jpg',
      '/corporate/docs/lj-brochure-fisico-p02.jpg',
    ],
    driveUrl: 'https://drive.google.com/file/d/1VizMPB1YmoWfHqQxB4j2eDem5WLpbBE1/view',
  },
  {
    id: 'honor-pad9-brochure',
    index: '05',
    title: {
      en: 'HONOR Pad9 — Trifold Brochure',
      es: 'HONOR Pad9 — Brochure Tríptico',
    },
    client: 'HONOR',
    year: '2025',
    docType: {
      en: 'Retail Print Brochure',
      es: 'Brochure Impreso Retail',
    },
    specs: '270×210 mm · 2 Faces',
    description: {
      en: 'Point-of-sale trifold brochure (front and back) developed for HONOR Pad9 retail distribution, organizing display, audio, and productivity specs for fast in-store reading.',
      es: 'Brochure tríptico de punto de venta (tiro y retiro) desarrollado para HONOR Pad9, organizando especificaciones de pantalla, audio y productividad para lectura rápida en tienda.',
    },
    cover: '/corporate/docs/honor-pad9-front.jpg',
    pages: [
      '/corporate/docs/honor-pad9-front.jpg',
      '/corporate/docs/honor-pad9-back.jpg',
    ],
    driveUrl: 'https://drive.google.com/drive/folders/12KAdU8wfE-RU4cxjpTTfeVAVfx5-X5aO',
  },
  {
    id: 'honor-x6a-brochure',
    index: '06',
    title: {
      en: 'HONOR X6a — Trifold Brochure',
      es: 'HONOR X6a — Brochure Tríptico',
    },
    client: 'HONOR',
    year: '2025',
    docType: {
      en: 'Retail Print Brochure',
      es: 'Brochure Impreso Retail',
    },
    specs: '270×210 mm · 2 Faces',
    description: {
      en: 'Commercial retail trifold brochure for HONOR X6a highlighting battery longevity, storage, and camera key selling points across front and back print faces.',
      es: 'Brochure tríptico comercial para HONOR X6a destacando argumentos clave de batería, almacenamiento y cámara en ambas caras impresas para canal retail.',
    },
    cover: '/corporate/docs/honor-x6a-front.jpg',
    pages: [
      '/corporate/docs/honor-x6a-front.jpg',
      '/corporate/docs/honor-x6a-back.jpg',
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1TgxmP9gjZbOfOflrA3WpbXOW1hHuKfCE',
  },
];

export const HONOR_600_ADS: ProductAdAsset[] = [
  // Falcao Edition
  {
    id: 'h600-falcao-post',
    title: { en: 'HONOR 600 × Falcao — Feed Post', es: 'HONOR 600 × Falcao — Post Feed' },
    campaign: 'HONOR 600',
    series: { en: 'Falcao Edition', es: 'Edición Falcao' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/h600-falcao-1080x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/1Hf88RqnDOELfxnvcSsBa1m-oFdAubPgT/view',
  },
  {
    id: 'h600-falcao-story',
    title: { en: 'HONOR 600 × Falcao — Story Ad', es: 'HONOR 600 × Falcao — Historia' },
    campaign: 'HONOR 600',
    series: { en: 'Falcao Edition', es: 'Edición Falcao' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/h600-falcao-1080x1920.jpg',
    driveUrl: 'https://drive.google.com/file/d/1V0nrgA588ngC-u-pjZlR6DnNilhxtcE9/view',
  },
  {
    id: 'h600-falcao-banner',
    title: { en: 'HONOR 600 × Falcao — Display Banner', es: 'HONOR 600 × Falcao — Banner Display' },
    campaign: 'HONOR 600',
    series: { en: 'Falcao Edition', es: 'Edición Falcao' },
    format: '16:9',
    dimensions: '1920 × 1080',
    formatLabel: { en: 'Banner 16:9', es: 'Banner 16:9' },
    src: '/corporate/ads/h600-falcao-1920x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/1VVoImrDOZMiDziZWUJvga1wbxAHQLj6k/view',
  },
  // Product Focus
  {
    id: 'h600-producto-post',
    title: { en: 'HONOR 600 Product — Feed Post', es: 'HONOR 600 Producto — Post Feed' },
    campaign: 'HONOR 600',
    series: { en: 'Product Focus', es: 'Foco Producto' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/h600-producto-1080x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/10PQzTU16Qq8GJfnpd0JT5d1p9B-y41SY/view',
  },
  {
    id: 'h600-producto-story',
    title: { en: 'HONOR 600 Product — Story Ad', es: 'HONOR 600 Producto — Historia' },
    campaign: 'HONOR 600',
    series: { en: 'Product Focus', es: 'Foco Producto' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/h600-producto-1080x1920.jpg',
    driveUrl: 'https://drive.google.com/file/d/14vY-ByBe8LPf7M54h44xSD_Mf3bZrOc3/view',
  },
  {
    id: 'h600-producto-banner',
    title: { en: 'HONOR 600 Product — Display Banner', es: 'HONOR 600 Producto — Banner Display' },
    campaign: 'HONOR 600',
    series: { en: 'Product Focus', es: 'Foco Producto' },
    format: '16:9',
    dimensions: '1920 × 1080',
    formatLabel: { en: 'Banner 16:9', es: 'Banner 16:9' },
    src: '/corporate/ads/h600-producto-1920x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/1hoRTx2SfUgX13-ljQB05YEHtWcNT236h/view',
  },
];

export const HM8L_CAROUSEL_POSTS: ProductAdAsset[] = [
  {
    id: 'hm8l-cp-1',
    title: { en: 'Magic8 Lite Carousel — Slide 01', es: 'Magic8 Lite Carrusel — Lámina 01' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Post', es: 'Carrusel Meta · Post' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/hm8l-carrusel-post-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1K0-E94pbfSUxsXWWND0kjeVlCy0lIam0/view',
  },
  {
    id: 'hm8l-cp-2',
    title: { en: 'Magic8 Lite Carousel — Slide 02', es: 'Magic8 Lite Carrusel — Lámina 02' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Post', es: 'Carrusel Meta · Post' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/hm8l-carrusel-post-2.jpg',
    driveUrl: 'https://drive.google.com/file/d/1rHLRFg8fIzYLEgTrx7YA7Vr_nv-fQDcL/view',
  },
  {
    id: 'hm8l-cp-3',
    title: { en: 'Magic8 Lite Carousel — Slide 03', es: 'Magic8 Lite Carrusel — Lámina 03' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Post', es: 'Carrusel Meta · Post' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/hm8l-carrusel-post-3.jpg',
    driveUrl: 'https://drive.google.com/file/d/1mimHZy6yw_ZsNRbQ1kJ-23b31lguQ_Ow/view',
  },
  {
    id: 'hm8l-cp-4',
    title: { en: 'Magic8 Lite Carousel — Slide 04', es: 'Magic8 Lite Carrusel — Lámina 04' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Post', es: 'Carrusel Meta · Post' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/hm8l-carrusel-post-4.jpg',
    driveUrl: 'https://drive.google.com/file/d/1mWWZGJ6ltpjJyOgE4vNCzfQ399MML2tA/view',
  },
];

export const HM8L_CAROUSEL_STORIES: ProductAdAsset[] = [
  {
    id: 'hm8l-cs-1',
    title: { en: 'Magic8 Lite Story — Frame 01', es: 'Magic8 Lite Historia — Cuadro 01' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Story', es: 'Carrusel Meta · Historia' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/hm8l-carrusel-story-1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1kLUt1nvC_0CValzXRa-m-htczN__K4Ts/view',
  },
  {
    id: 'hm8l-cs-2',
    title: { en: 'Magic8 Lite Story — Frame 02', es: 'Magic8 Lite Historia — Cuadro 02' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Story', es: 'Carrusel Meta · Historia' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/hm8l-carrusel-story-2.jpg',
    driveUrl: 'https://drive.google.com/file/d/1WRr-kn2i63wFPW0CcekUYKnWoKsu5qWo/view',
  },
  {
    id: 'hm8l-cs-3',
    title: { en: 'Magic8 Lite Story — Frame 03', es: 'Magic8 Lite Historia — Cuadro 03' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Story', es: 'Carrusel Meta · Historia' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/hm8l-carrusel-story-3.jpg',
    driveUrl: 'https://drive.google.com/file/d/1qs8g4vs5OYmPdv1xZ8raZa6J8eAMD8tc/view',
  },
  {
    id: 'hm8l-cs-4',
    title: { en: 'Magic8 Lite Story — Frame 04', es: 'Magic8 Lite Historia — Cuadro 04' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Meta Carousel · Story', es: 'Carrusel Meta · Historia' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/hm8l-carrusel-story-4.jpg',
    driveUrl: 'https://drive.google.com/file/d/1XC7h7oqr2grjX43V9XrOpwB-77KoeO9e/view',
  },
];

export const HM8L_STATIC_SETS: ProductAdAsset[] = [
  // Set 02
  {
    id: 'hm8l-s2-post',
    title: { en: 'Magic8 Lite Set 02 — Feed Post', es: 'Magic8 Lite Serie 02 — Post Feed' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Performance Set 02', es: 'Serie Performance 02' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/hm8l-estatico2-1080x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/12t2LwSRVlufh8AyLyamj1DIUQFAOrfM7/view',
  },
  {
    id: 'hm8l-s2-story',
    title: { en: 'Magic8 Lite Set 02 — Story Ad', es: 'Magic8 Lite Serie 02 — Historia' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Performance Set 02', es: 'Serie Performance 02' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/hm8l-estatico2-1080x1920.jpg',
    driveUrl: 'https://drive.google.com/file/d/1XAhaDDVtxYnHbjPdbBxlVpW1raYz77ns/view',
  },
  {
    id: 'hm8l-s2-banner',
    title: { en: 'Magic8 Lite Set 02 — Display Banner', es: 'Magic8 Lite Serie 02 — Banner Display' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Performance Set 02', es: 'Serie Performance 02' },
    format: '16:9',
    dimensions: '1920 × 1080',
    formatLabel: { en: 'Banner 16:9', es: 'Banner 16:9' },
    src: '/corporate/ads/hm8l-estatico2-1920x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/1MyqLzQz05MklcU8h_dNFv_2EzKjIUdev/view',
  },
  // Set 08
  {
    id: 'hm8l-s8-post',
    title: { en: 'Magic8 Lite Set 03 — Feed Post', es: 'Magic8 Lite Serie 03 — Post Feed' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Performance Set 03', es: 'Serie Performance 03' },
    format: '1:1',
    dimensions: '1080 × 1080',
    formatLabel: { en: 'Post 1:1', es: 'Post 1:1' },
    src: '/corporate/ads/hm8l-estatico8-1080x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/16JdG4DkATId-BeDFdbEjx8zzgL74jTwn/view',
  },
  {
    id: 'hm8l-s8-story',
    title: { en: 'Magic8 Lite Set 03 — Story Ad', es: 'Magic8 Lite Serie 03 — Historia' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Performance Set 03', es: 'Serie Performance 03' },
    format: '9:16',
    dimensions: '1080 × 1920',
    formatLabel: { en: 'Story 9:16', es: 'Historia 9:16' },
    src: '/corporate/ads/hm8l-estatico8-1080x1920.jpg',
    driveUrl: 'https://drive.google.com/file/d/13X6Y_n-yYCOYAHBV10GxeyNvW5mKkQGA/view',
  },
  {
    id: 'hm8l-s8-banner',
    title: { en: 'Magic8 Lite Set 03 — Display Banner', es: 'Magic8 Lite Serie 03 — Banner Display' },
    campaign: 'HONOR Magic8 Lite',
    series: { en: 'Performance Set 03', es: 'Serie Performance 03' },
    format: '16:9',
    dimensions: '1920 × 1080',
    formatLabel: { en: 'Banner 16:9', es: 'Banner 16:9' },
    src: '/corporate/ads/hm8l-estatico8-1920x1080.jpg',
    driveUrl: 'https://drive.google.com/file/d/13crI7c93AvsHAO1qkGHH2BHC6-erWy0h/view',
  },
];

export const MOTION_PRODUCT_ADS: MotionAdAsset[] = [
  {
    id: 'hm8l-battery-square',
    capsuleId: 'battery',
    capsuleTitle: {
      en: 'Battery Endurance Capsule',
      es: 'Cápsula de Batería',
    },
    campaign: 'HONOR Magic8 Lite',
    format: '1:1',
    formatLabel: { en: 'Square 1:1', es: 'Cuadrado 1:1' },
    duration: '15s',
    videoSrc: '/corporate/videos/hm8l-battery-square.mp4',
    posterSrc: '/corporate/videos/hm8l-battery-square-poster.jpg',
    driveUrl: 'https://drive.google.com/file/d/1vTKFbYNIRoQzHRsfRze2Uv2Gj7yrCejj/view',
  },
  {
    id: 'hm8l-battery-horizontal',
    capsuleId: 'battery',
    capsuleTitle: {
      en: 'Battery Endurance Capsule',
      es: 'Cápsula de Batería',
    },
    campaign: 'HONOR Magic8 Lite',
    format: '16:9',
    formatLabel: { en: 'Horizontal 16:9', es: 'Horizontal 16:9' },
    duration: '15s',
    videoSrc: '/corporate/videos/hm8l-battery-horizontal.mp4',
    posterSrc: '/corporate/videos/hm8l-battery-horizontal-poster.jpg',
    driveUrl: 'https://drive.google.com/file/d/1rf0qUYtAqygr5-JIrWFFDweouDwiVmGm/view',
  },
  {
    id: 'hm8l-battery-vertical',
    capsuleId: 'battery',
    capsuleTitle: {
      en: 'Battery Endurance Capsule',
      es: 'Cápsula de Batería',
    },
    campaign: 'HONOR Magic8 Lite',
    format: '9:16',
    formatLabel: { en: 'Vertical 9:16', es: 'Vertical 9:16' },
    duration: '15s',
    videoSrc: '/corporate/videos/hm8l-battery-vertical.mp4',
    posterSrc: '/corporate/videos/hm8l-battery-vertical-poster.jpg',
    driveUrl: 'https://drive.google.com/file/d/107pSJ0zi2I8uZUgJ2Yibe3zHtuaDdiXP/view',
  },
  {
    id: 'hm8l-waterproof-square',
    capsuleId: 'waterproof',
    capsuleTitle: {
      en: 'Water Resistance Capsule',
      es: 'Cápsula Resistencia al Agua',
    },
    campaign: 'HONOR Magic8 Lite',
    format: '1:1',
    formatLabel: { en: 'Square 1:1', es: 'Cuadrado 1:1' },
    duration: '15s',
    videoSrc: '/corporate/videos/hm8l-waterproof-square.mp4',
    posterSrc: '/corporate/videos/hm8l-waterproof-square-poster.jpg',
    driveUrl: 'https://drive.google.com/file/d/1gxMO66ClF0w1v6SOYij64-P1b7WWRQ8H/view',
  },
  {
    id: 'hm8l-waterproof-horizontal',
    capsuleId: 'waterproof',
    capsuleTitle: {
      en: 'Water Resistance Capsule',
      es: 'Cápsula Resistencia al Agua',
    },
    campaign: 'HONOR Magic8 Lite',
    format: '16:9',
    formatLabel: { en: 'Horizontal 16:9', es: 'Horizontal 16:9' },
    duration: '15s',
    videoSrc: '/corporate/videos/hm8l-waterproof-horizontal.mp4',
    posterSrc: '/corporate/videos/hm8l-waterproof-horizontal-poster.jpg',
    driveUrl: 'https://drive.google.com/file/d/13IlE8sI8_IOpDxL1bnI4VCcml92thmD4/view',
  },
  {
    id: 'hm8l-waterproof-vertical',
    capsuleId: 'waterproof',
    capsuleTitle: {
      en: 'Water Resistance Capsule',
      es: 'Cápsula Resistencia al Agua',
    },
    campaign: 'HONOR Magic8 Lite',
    format: '9:16',
    formatLabel: { en: 'Vertical 9:16', es: 'Vertical 9:16' },
    duration: '15s',
    videoSrc: '/corporate/videos/hm8l-waterproof-vertical.mp4',
    posterSrc: '/corporate/videos/hm8l-waterproof-vertical-poster.jpg',
    driveUrl: 'https://drive.google.com/file/d/18y0fpa7zLU-ebz93XdvoF9kMRnSlDe1g/view',
  },
];

export const ALL_STATIC_PRODUCT_ADS: ProductAdAsset[] = [
  ...HONOR_600_ADS,
  ...HM8L_CAROUSEL_POSTS,
  ...HM8L_CAROUSEL_STORIES,
  ...HM8L_STATIC_SETS,
];
