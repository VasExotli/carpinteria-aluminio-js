import type { ThemeKey } from "./themePresets";

// ============================================================================
// CENTRALIZED CLIENT CONFIGURATION (3-Minute Re-Skin File)
// Cambia exclusivamente los valores de este archivo para adaptar la plantilla
// a cualquier carpintería metálica, cerramientos o reformas en España.
// ============================================================================

export type ServiceIconKey =
  | "layers"
  | "split"
  | "maximize"
  | "blinds"
  | "door"
  | "wrench";

export type WorkTypeOption =
  | "Ventanas"
  | "Cerramiento terraza"
  | "Mosquiteras / Persianas"
  | "Reparación";

export type PriorityOption =
  | "Aislamiento frío/ruido"
  | "Acabado Bicolor"
  | "Estándar";

export type QuantityOption =
  | "1–2 unidades"
  | "3–5 ventanas"
  | "Vivienda completa";

export interface ClientService {
  id: string;
  code: string;
  specTag: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  configuratorWorkType: WorkTypeOption;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string[];
}

export interface ClientTestimonial {
  quote: string;
  context: string;
  authorLabel: string;
  featured?: boolean;
}

export type ArchitecturalVisualKind = "hero-elevation" | "thermal-section";

export interface ClientImageSlot {
  /** Sustituye null por una ruta local (ej. "./images/taller.jpg") para mostrar foto real */
  src: string | null;
  visualKind: ArchitecturalVisualKind;
  alt: string;
  recommendedSize: string;
  unsplashQuery: string;
  label: string;
}

export interface ClientConfig {
  /** Presets disponibles: "anodized-architect" | "midnight-glazing" | "warm-reforma" */
  theme: ThemeKey;
  businessName: string;
  shortName: string;
  monogram: string;
  tagline: string;
  city: string;
  zoneLabel: string;
  foundedNote: string;
  heroHeadlineLines: string[];
  heroSubheadline: string;
  heroTrustPills: string[];
  heroImageCaption: string;
  phonePrimaryDisplay: string;
  phonePrimaryHref: string;
  phoneSecondaryDisplay: string;
  phoneSecondaryHref: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  address: string;
  openingHours: { days: string; hours: string }[];
  hoursNote: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  marqueeSpecs: string[];
  servicesSection: {
    index: string;
    title: string;
    subtitle: string;
  };
  services: ClientService[];
  configurator: {
    index: string;
    title: string;
    subtitle: string;
    workTypes: WorkTypeOption[];
    priorities: PriorityOption[];
    quantities: QuantityOption[];
  };
  processSection: {
    index: string;
    title: string;
    subtitle: string;
    differentiators: { title: string; detail: string }[];
    steps: ProcessStep[];
  };
  reviewsSummary: {
    index: string;
    /** Pon en true solo cuando se conecten reseñas verificadas con recuento real */
    showRatingBadge: boolean;
    ratingValue: string;
    reviewCount: number;
    sectionTitle: string;
    sectionSubtitle: string;
    googleMapsUrl: string;
  };
  testimonials: ClientTestimonial[];
  locationSection: {
    index: string;
    title: string;
    subtitle: string;
  };
  images: {
    hero: ClientImageSlot;
    workshop: ClientImageSlot;
  };
  legal: {
    legalEntity: string;
    nifPlaceholder: string;
    address: string;
    email: string;
  };
}

export const clientConfig: ClientConfig = {
  theme: "midnight-glazing",
  businessName: "Carpintería de Aluminio J.S.",
  shortName: "Aluminio J.S.",
  monogram: "JS",
  tagline: "Fabricación, instalación y reparación a medida en Valladolid",
  city: "Valladolid",
  zoneLabel: "C. del Arca Real, 20 · 47013 Valladolid",
  foundedNote: "4,6 ★ (19 reseñas en Google) · Valladolid",
  heroHeadlineLines: [
    "Carpintería de aluminio a medida en Valladolid:",
    "precisión, plazos y acabado impecable",
  ],
  heroSubheadline:
    "Fabricamos e instalamos ventanas de aluminio y PVC, cerramientos de terrazas, mosquiteras a medida, persianas térmicas y puertas de aluminio desde C. del Arca Real, 20 (Valladolid) con asesoramiento directo y compromiso de plazos.",
  heroTrustPills: [
    "Ventanas Aluminio y PVC",
    "Cerramientos y Mosquiteras",
    "Medición y presupuesto sin compromiso",
  ],
  heroImageCaption: "VENTANAS BICOLOR RPT · MOSQUITERAS · CERRAMIENTOS A MEDIDA",
  phonePrimaryDisplay: "+34 625 44 46 42",
  phonePrimaryHref: "tel:+34625444642",
  phoneSecondaryDisplay: "983 47 77 03",
  phoneSecondaryHref: "tel:+34983477703",
  whatsappNumber: "34625444642",
  whatsappDefaultMessage:
    "Hola, me gustaría solicitar medición y presupuesto sin compromiso con Carpintería de Aluminio J.S. en Valladolid.",
  address: "C. del Arca Real, 20, 47013 Valladolid",
  openingHours: [
    { days: "Lunes a jueves", hours: "07:30 – 13:30 y 15:30 – 19:30" },
    { days: "Viernes", hours: "07:30 – 15:30" },
    { days: "Sábados y domingos", hours: "Cerrado" },
  ],
  hoursNote: "Desplazamiento a domicilio en Valladolid para toma de medidas y presupuesto.",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Carpinteria+de+Aluminio+J.S.+Calle+del+Arca+Real+20+47013+Valladolid",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Calle+del+Arca+Real,+20,+47013+Valladolid+Espa%C3%B1a&t=&z=16&ie=UTF8&iwloc=&output=embed",
  marqueeSpecs: [
    "Ventanas Aluminio y PVC",
    "Cerramientos de Terrazas y Porches",
    "Mosquiteras Enrollables y Fijas",
    "Persianas Térmicas y Motorizadas",
    "Puertas y Mamparas a Medida",
    "Presupuesto Sin Compromiso",
  ],
  servicesSection: {
    index: "01",
    title: "Soluciones de carpintería fabricadas a medida",
    subtitle:
      "Medimos e instalamos cada hueco al milímetro en Valladolid para mejorar el aislamiento térmico y acústico, proteger tu vivienda y cuidar cada acabado.",
  },
  services: [
    {
      id: "ventanas-aluminio-pvc",
      code: "01",
      specTag: "ALUMINIO RPT / PVC",
      title: "Ventanas de aluminio y PVC a medida",
      description:
        "Perfiles con Rotura de Puente Térmico, apertura oscilobatiente o corredera y doble acristalamiento para aislar del frío y el ruido.",
      icon: "layers",
      configuratorWorkType: "Ventanas",
    },
    {
      id: "cerramientos-terrazas-porches",
      code: "02",
      specTag: "TERRAZAS, PORCHES Y GALERÍAS",
      title: "Cerramientos de terrazas, porches y galerías",
      description:
        "Aprovecha tu terraza o porche durante todo el año con estructuras estancas, acabados bicolor y acristalamiento a medida.",
      icon: "maximize",
      configuratorWorkType: "Cerramiento terraza",
    },
    {
      id: "mosquiteras-medida",
      code: "03",
      specTag: "ENROLLABLES Y FIJAS",
      title: "Mosquiteras enrollables y fijas a medida",
      description:
        "Fabricación e instalación de mosquiteras enrollables, correderas o fijas adaptadas al color de tus ventanas y puertas de terraza.",
      icon: "split",
      configuratorWorkType: "Mosquiteras / Persianas",
    },
    {
      id: "persianas-termicas-motorizadas",
      code: "04",
      specTag: "AISLAMIENTO Y MOTORIZACIÓN",
      title: "Persianas térmicas y motorizadas",
      description:
        "Lamas de aluminio térmico con espuma aislante, cajones estancos y motorización con pulsador o mando para máximo confort.",
      icon: "blinds",
      configuratorWorkType: "Mosquiteras / Persianas",
    },
    {
      id: "puertas-aluminio-mamparas",
      code: "05",
      specTag: "ACCESOS Y BAÑOS",
      title: "Puertas de aluminio y mamparas",
      description:
        "Puertas de entrada, accesos a patio, separadores acristalados y mamparas de baño fabricadas a medida con vidrio templado.",
      icon: "door",
      configuratorWorkType: "Cerramiento terraza",
    },
    {
      id: "reparacion-ajuste-metalica",
      code: "06",
      specTag: "SERVICIO TÉCNICO",
      title: "Reparación y ajuste de carpintería metálica",
      description:
        "Ajuste de hojas descolgadas, cambio de bisagras, rodamientos de correderas, manillas, cerraduras y reparación de persianas.",
      icon: "wrench",
      configuratorWorkType: "Reparación",
    },
  ],
  configurator: {
    index: "02",
    title: "Configura tu solicitud de medición por WhatsApp",
    subtitle:
      "Elige el tipo de trabajo, tu prioridad técnica y el volumen aproximado. Generamos el mensaje listo para enviarlo directo al taller.",
    workTypes: [
      "Ventanas",
      "Cerramiento terraza",
      "Mosquiteras / Persianas",
      "Reparación",
    ],
    priorities: ["Aislamiento frío/ruido", "Acabado Bicolor", "Estándar"],
    quantities: ["1–2 unidades", "3–5 ventanas", "Vivienda completa"],
  },
  processSection: {
    index: "03",
    title: "De nuestro taller a tu vivienda",
    subtitle:
      "Atención directa desde C. del Arca Real, 20 en Valladolid: resolvemos tus dudas, aconsejamos la mejor solución y cumplimos los plazos acordados.",
    differentiators: [
      {
        title: "Cumplimiento estricto de plazos",
        detail:
          "Planificamos la fabricación y el montaje contigo desde el primer día para entregar cada obra en la fecha comprometida.",
      },
      {
        title: "Asesoramiento cercano y transparente",
        detail:
          "Resolvemos cada duda sobre perfiles, vidrios, persianas o mosquiteras y te recomendamos la opción más adecuada.",
      },
      {
        title: "Acabados limpios y a medida",
        detail:
          "Cuidamos el color exterior de tu comunidad, el remate perimetral y el ajuste fino de cierres y herrajes.",
      },
      {
        title: "4,6★ avalados en Google",
        detail:
          "Clientes en Valladolid destacan la calidad del resultado final, la profesionalidad y el trato recibido.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Toma de medidas y asesoramiento",
        summary:
          "Atendemos tu consulta en C. del Arca Real, 20 o visitamos tu vivienda en Valladolid para medir cada hueco sin compromiso.",
        details: [
          "Evaluación de aislamiento térmico, ruido y orientación",
          "Asesoramiento sobre apertura, color bicolor, persianas y mosquiteras",
          "Presupuesto detallado y plazo de entrega claro",
        ],
      },
      {
        number: "02",
        title: "Fabricación a medida",
        summary:
          "Preparamos tus ventanas, cerramientos, mosquiteras o mamparas con perfiles de aluminio o PVC ajustados al milímetro.",
        details: [
          "Corte y ensamblaje preciso de marcos y hojas",
          "Doble o triple acristalamiento de alta eficiencia",
          "Revisión previa de herrajes, motores y guías",
        ],
      },
      {
        number: "03",
        title: "Instalación limpia y ajuste final",
        summary:
          "Montamos la carpintería protegiendo tu vivienda, sellamos perimetralmente y comprobamos cada cierre antes de entregar.",
        details: [
          "Sellado aislante y remate limpio sin obras innecesarias",
          "Regulación de bisagras, persianas motorizadas y mosquiteras",
          "Comprobación final junto al cliente",
        ],
      },
    ],
  },
  reviewsSummary: {
    index: "04",
    showRatingBadge: true,
    ratingValue: "4,6",
    reviewCount: 19,
    sectionTitle: "Trabajos avalados por nuestros clientes en Valladolid",
    sectionSubtitle:
      "Opiniones reales de clientes en Google que destacan el trato, el cumplimiento de plazos y la calidad del acabado final.",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Carpinteria+de+Aluminio+J.S.+Calle+del+Arca+Real+20+47013+Valladolid",
  },
  testimonials: [
    {
      quote:
        "Muy buena experiencia con esta carpintería de aluminio. Me hicieron un trabajo impecable, cumpliendo los plazos y con mucha profesionalidad. La atención fue excelente, siempre dispuestos a resolver dudas y aconsejar la mejor solución. El resultado final quedó perfecto y estoy muy contento con la calidad. Los recomiendo totalmente.",
      context: "Reseña en Google · Carpintería de aluminio",
      authorLabel: "Marcos Sanz Tasis",
      featured: true,
    },
    {
      quote:
        "Hace unos días fui a pedir presupuesto, buena atención.",
      context: "Reseña en Google · Presupuesto y atención",
      authorLabel: "Jairo Cucu",
    },
  ],
  locationSection: {
    index: "05",
    title: "Taller y atención directa en Valladolid",
    subtitle:
      "Te atendemos en C. del Arca Real, 20 (47013 Valladolid) y nos desplazamos por toda la ciudad y alrededores para medir e instalar.",
  },
  images: {
    hero: {
      src: "./images/js-ventana-bicolor.jpg",
      visualKind: "hero-elevation",
      alt: "Ventana de aluminio bicolor instalada a medida por Carpintería de Aluminio J.S. en Valladolid",
      recommendedSize: "1200 × 900 px (4:3)",
      unsplashQuery: "modern architectural black aluminum frame window living room daylight",
      label: "Ventana bicolor RPT · Instalación real",
    },
    workshop: {
      src: "./images/js-mosquitera-porche.jpg",
      visualKind: "thermal-section",
      alt: "Mosquitera y cerramiento exterior en aluminio oscuro instalado a medida por Carpintería de Aluminio J.S.",
      recommendedSize: "1200 × 900 px (4:3)",
      unsplashQuery: "aluminum window profile cross section architectural hardware",
      label: "Mosquiteras y cerramientos a medida",
    },
  },
  legal: {
    legalEntity: "Carpintería de Aluminio J.S.",
    nifPlaceholder: "Pendiente de NIF/CIF",
    address: "C. del Arca Real, 20, 47013 Valladolid",
    email: "contacto@aluminiojsvalladolid.es",
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? clientConfig.whatsappDefaultMessage;
  return `https://wa.me/${clientConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildConfiguratorMessage(
  workType: WorkTypeOption,
  priority: PriorityOption,
  quantity: QuantityOption
): string {
  return `Hola, me gustaría solicitar medición y presupuesto sin compromiso en Valladolid. Trabajo: ${workType}. Prioridad: ${priority}. Cantidad aproximada: ${quantity}.`;
}
