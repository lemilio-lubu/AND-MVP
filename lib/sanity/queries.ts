import { BLOG_ARTICLES, type BlogArticle } from "@/lib/content/blog";
import { sanityFetch } from "./client";

export interface CmsClientLogo {
  id: string;
  name: string;
  src: string;
}

export interface CmsTestimonial {
  id: string;
  company: string;
  tenure: string;
  quote: string;
  avatarUrl?: string;
}

export interface CmsFaq {
  question: string;
  answer: string;
}

export interface CmsSiteSettings {
  totalSavingsAmount: number;
  activeClientsLabel: string;
}

export interface CmsBlogArticle extends BlogArticle {
  coverImageUrl?: string;
}

export const DEFAULT_CLIENT_LOGOS: CmsClientLogo[] = [
  { id: "l-1", src: "/logos-empresas/LOGO_CLIENTES-04.png", name: "Cliente AND 1" },
  { id: "l-2", src: "/logos-empresas/LOGO_CLIENTES-05.png", name: "Cliente AND 2" },
  { id: "l-3", src: "/logos-empresas/LOGO_CLIENTES-06.png", name: "Cliente AND 3" },
  { id: "l-4", src: "/logos-empresas/LOGO_CLIENTES-07.png", name: "Cliente AND 4" },
  { id: "l-5", src: "/logos-empresas/LOGO_CLIENTES-08.png", name: "Cliente AND 5" },
  { id: "l-6", src: "/logos-empresas/LOGO_CLIENTES-09.png", name: "Cliente AND 6" },
  { id: "l-7", src: "/logos-empresas/LOGO_CLIENTES-10.png", name: "Cliente AND 7" },
  { id: "l-8", src: "/logos-empresas/LOGO_CLIENTES-11.png", name: "Cliente AND 8" },
  {
    id: "l-9",
    src: "/logos-empresas/LOGO_CLIENTES_Mesa de trabajo 1 copia 2.png",
    name: "Cliente AND 9",
  },
];

export const DEFAULT_TESTIMONIALS: CmsTestimonial[] = [
  {
    id: "client-1",
    company: "Ecuadorian Architecture",
    tenure: "Cliente hace 5 meses",
    quote:
      "Con AND Local Ads ordenamos toda nuestra inversión en Meta y Google Ads con factura local válida para el SRI. Ahora cerramos el mes en minutos y sin gastos no deducibles.",
  },
  {
    id: "client-2",
    company: "Estudio Creativo Norte",
    tenure: "Cliente hace 8 meses",
    quote:
      "Las recargas son inmediatas y nuestro equipo financiero tiene visibilidad total de cada factura desde un solo panel. El ahorro anual se nota desde el primer trimestre.",
  },
  {
    id: "client-3",
    company: "Grupo Comercial Pacífico",
    tenure: "Cliente hace 1 año",
    quote:
      "Pasamos de lidiar con tarjetas internacionales y recargos de ISD a recibir una única factura local por toda la pauta digital. Transparencia total de principio a fin.",
  },
  {
    id: "client-4",
    company: "Andes Retail Co.",
    tenure: "Cliente hace 6 meses",
    quote:
      "Aprovechar el IVA como crédito tributario y deducir el 100% de la pauta nos permitió reinvertir casi dos meses adicionales de campañas al año sin subir presupuesto.",
  },
  {
    id: "client-5",
    company: "Quito Mobility Lab",
    tenure: "Cliente hace 9 meses",
    quote:
      "El acompañamiento del equipo de AND hace toda la diferencia. Cada recarga y cada comprobante queda respaldado con trazabilidad exacta para auditoría.",
  },
  {
    id: "client-6",
    company: "Soluciones Digitales EC",
    tenure: "Cliente hace 7 meses",
    quote:
      "Gestionamos pauta en TikTok, Meta y Google con un proceso simple: confirmamos monto, recibimos factura local y activamos campañas sin fricción.",
  },
];

export const DEFAULT_FAQS: CmsFaq[] = [
  {
    question: "¿AND es una agencia de publicidad?",
    answer:
      "No somos una agencia tradicional de manejo de campañas: AND es una infraestructura financiera y de facturación local que te permite nacionalizar tus facturas de pauta digital en Meta, Google, TikTok y X Ads para optimizar impuestos y mantener total control de tu inversión.",
  },
  {
    question: "¿Con qué tipo de empresas trabajan?",
    answer:
      "Trabajamos con empresas, marcas, comercios y agencias en Ecuador y la región que invierten regularmente en publicidad digital y buscan deducir legalmente el 100% de su gasto ante el SRI.",
  },
  {
    question: "¿Cómo funciona la facturación local?",
    answer:
      "Confirmas el monto de pauta que necesitas, recibes el cálculo transparente y una factura local válida fiscalmente, realizas tu pago a nuestra cuenta local y acreditamos el saldo en tus cuentas publicitarias.",
  },
  {
    question: "¿Qué beneficios tiene recibir una factura local?",
    answer:
      "Evitas la carga oculta por gasto no deducible (25% de Impuesto a la Renta), aprovechas el IVA como crédito tributario, centralizas comprobantes de todas tus plataformas y simplificas tu cierre contable mensual.",
  },
];

export const DEFAULT_SITE_SETTINGS: CmsSiteSettings = {
  totalSavingsAmount: 1173040,
  activeClientsLabel: "+50 clientes activos",
};

export async function getClientLogos(): Promise<CmsClientLogo[]> {
  const query = `*[_type == "clientLogo" && active != false] | order(order asc, _createdAt desc) {
    "id": _id,
    name,
    "src": logo.asset->url
  }`;
  const rows = await sanityFetch<CmsClientLogo[]>(query);
  const valid = (rows ?? []).filter((row) => Boolean(row.src));
  return valid.length > 0 ? valid : DEFAULT_CLIENT_LOGOS;
}

export async function getTestimonials(): Promise<CmsTestimonial[]> {
  const query = `*[_type == "testimonial" && active != false] | order(order asc, _createdAt desc) {
    "id": _id,
    company,
    tenure,
    quote,
    "avatarUrl": avatar.asset->url
  }`;
  const rows = await sanityFetch<CmsTestimonial[]>(query);
  const valid = (rows ?? []).filter((row) => Boolean(row.company && row.quote));
  return valid.length > 0 ? valid : DEFAULT_TESTIMONIALS;
}

export async function getFaqs(): Promise<CmsFaq[]> {
  const query = `*[_type == "faq" && active != false] | order(order asc, _createdAt asc) {
    question,
    answer
  }`;
  const rows = await sanityFetch<CmsFaq[]>(query);
  const valid = (rows ?? []).filter((row) => Boolean(row.question && row.answer));
  return valid.length > 0 ? valid : DEFAULT_FAQS;
}

export async function getSiteSettings(): Promise<CmsSiteSettings> {
  const query = `*[_type == "siteSettings"][0] {
    totalSavingsAmount,
    activeClientsLabel
  }`;
  const data = await sanityFetch<Partial<CmsSiteSettings>>(query);
  return {
    totalSavingsAmount:
      typeof data?.totalSavingsAmount === "number" && data.totalSavingsAmount > 0
        ? data.totalSavingsAmount
        : DEFAULT_SITE_SETTINGS.totalSavingsAmount,
    activeClientsLabel:
      data?.activeClientsLabel?.trim() || DEFAULT_SITE_SETTINGS.activeClientsLabel,
  };
}

type RawSanityPost = {
  slug?: string;
  title?: string;
  excerpt?: string;
  category?: string;
  publishedAt?: string;
  readingTimeMinutes?: number;
  authorName?: string;
  authorRole?: string;
  coverImageUrl?: string;
  sections?: { heading?: string; body?: string }[];
};

function mapSanityPost(post: RawSanityPost): CmsBlogArticle | null {
  if (!post.slug || !post.title) return null;
  const sections = (post.sections ?? [])
    .filter((s) => s.heading || s.body)
    .map((s) => ({
      heading: s.heading || "",
      paragraphs: (s.body || "")
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    }));

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || "",
    category: post.category || "Pauta Digital",
    publishedAt: (post.publishedAt || new Date().toISOString()).slice(0, 10),
    readingTimeMinutes: post.readingTimeMinutes || 4,
    author: {
      name: post.authorName || "Equipo AND Local Ads",
      role: post.authorRole || "AND Local Ads",
    },
    coverImageUrl: post.coverImageUrl,
    sections:
      sections.length > 0
        ? sections
        : [{ heading: post.title, paragraphs: [post.excerpt || ""] }],
  };
}

export async function getBlogArticles(): Promise<CmsBlogArticle[]> {
  const query = `*[_type == "blogPost" && published != false && defined(slug.current)] | order(publishedAt desc, _createdAt desc) {
    "slug": slug.current,
    title,
    excerpt,
    category,
    publishedAt,
    readingTimeMinutes,
    authorName,
    authorRole,
    "coverImageUrl": coverImage.asset->url,
    sections[]{ heading, body }
  }`;
  const rows = await sanityFetch<RawSanityPost[]>(query);
  const mapped = (rows ?? []).map(mapSanityPost).filter(Boolean) as CmsBlogArticle[];
  return mapped.length > 0 ? mapped : BLOG_ARTICLES;
}

export async function getBlogArticleBySlug(slug: string): Promise<CmsBlogArticle | undefined> {
  const query = `*[_type == "blogPost" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    excerpt,
    category,
    publishedAt,
    readingTimeMinutes,
    authorName,
    authorRole,
    "coverImageUrl": coverImage.asset->url,
    sections[]{ heading, body }
  }`;
  const row = await sanityFetch<RawSanityPost>(query, { slug });
  if (row) {
    const mapped = mapSanityPost(row);
    if (mapped) return mapped;
  }
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
