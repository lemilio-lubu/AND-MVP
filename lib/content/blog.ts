export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingTimeMinutes: number;
  author: {
    name: string;
    role: string;
  };
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "tu-inversion-publicitaria-bajo-control",
    title: "Tu inversión publicitaria, bajo control",
    excerpt:
      "Descubre cómo centralizar tus recargas de Meta, Google y TikTok Ads con factura local válida para el SRI y total trazabilidad financiera.",
    category: "Facturación Local",
    publishedAt: "2026-11-28",
    readingTimeMinutes: 4,
    author: {
      name: "Equipo AND Local Ads",
      role: "Operaciones Financieras",
    },
    sections: [
      {
        heading: "El costo oculto de pagar pauta con tarjeta internacional",
        paragraphs: [
          "Cuando una empresa en Ecuador paga directamente campañas en Meta Ads, Google Ads o TikTok Ads con tarjeta corporativa internacional, el gasto suele quedar sin sustento tributario local válido para deducibilidad.",
          "Además del 5% de ISD y el 15% de IVA no recuperable como crédito tributario, el mayor impacto ocurre al cierre fiscal: el gasto no deducible puede generar una carga adicional del 25% en Impuesto a la Renta.",
        ],
      },
      {
        heading: "Cómo funciona la nacionalización de facturas con AND",
        paragraphs: [
          "Con AND Local Ads recibes una factura local emitida formalmente por tu inversión publicitaria. Esto convierte tu pauta digital en un gasto 100% deducible y te permite aprovechar el IVA como crédito tributario.",
          "Desde un solo lugar puedes confirmar el monto, aprobar tu cálculo, realizar el pago local y recibir la recarga directa en tus cuentas publicitarias.",
        ],
      },
    ],
  },
  {
    slug: "guia-deducibilidad-pauta-digital-ecuador",
    title: "Guía práctica para deducir pauta digital en Ecuador",
    excerpt:
      "Todo lo que tu equipo contable y financiero necesita saber sobre ISD, crédito tributario de IVA y cumplimiento normativo en publicidad online.",
    category: "Cumplimiento SRI",
    publishedAt: "2026-11-20",
    readingTimeMinutes: 5,
    author: {
      name: "Equipo AND Local Ads",
      role: "Cumplimiento Tributario",
    },
    sections: [
      {
        heading: "Por qué las facturas del exterior complican tu cierre contable",
        paragraphs: [
          "Las plataformas digitales globales emiten comprobantes internacionales que no siempre cumplen los requisitos formales de deducibilidad local sin procesos adicionales de retención o respaldo.",
          "Para CFOs y contadores, esto se traduce en reprocesos mensuales, conciliaciones manuales de tarjetas y pérdida de eficiencia fiscal.",
        ],
      },
      {
        heading: "Trazabilidad completa mes a mes",
        paragraphs: [
          "Centralizar tus comprobantes locales te permite cruzar inversión por plataforma, revisar historial de facturas y demostrar el vínculo directo del gasto con la generación de ingresos gravados.",
        ],
      },
    ],
  },
  {
    slug: "optimiza-presupuesto-meta-google-tiktok-ads",
    title: "Cómo hacer rendir más tu presupuesto en Meta, Google y TikTok Ads",
    excerpt:
      "Convierte el ahorro fiscal en meses adicionales de pauta activa sin incrementar el presupuesto anual de marketing de tu empresa.",
    category: "Pauta Digital",
    publishedAt: "2026-11-12",
    readingTimeMinutes: 3,
    author: {
      name: "Equipo AND Local Ads",
      role: "Estrategia de Crecimiento",
    },
    sections: [
      {
        heading: "El ahorro tributario como motor de reinversión",
        paragraphs: [
          "Optimizar la estructura fiscal de tu pauta no solo reduce costos: libera caja real que puedes reinvertir directamente en adquisición de clientes y pruebas creativas.",
          "En empresas con inversiones desde $1,000 mensuales, la diferencia anual puede superar los $2,200 en ahorro neto frente al esquema informal.",
        ],
      },
      {
        heading: "Simula tu escenario en segundos",
        paragraphs: [
          "Usa nuestra calculadora interactiva para comparar tu gasto actual sin factura local frente a operar con AND y proyecta tu ahorro mensual y anual al instante.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
