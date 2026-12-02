import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicHeader } from "@/app/components/PublicHeader";
import { UnifiedFooter } from "@/app/landing/components/UnifiedFooter";
import { getBlogArticleBySlug, getBlogArticles } from "@/lib/sanity/queries";

export const revalidate = 60;

export async function generateStaticParams() {
  const articles = await getBlogArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getBlogArticleBySlug(slug);
  if (!article) {
    return { title: "Artículo no encontrado | AND Local Ads" };
  }
  return {
    title: `${article.title} | Blog AND Local Ads`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getBlogArticleBySlug(slug),
    getBlogArticles(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allArticles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <div
      className="font-zt-nature min-h-screen w-full bg-white text-[#333333]"
      style={{ colorScheme: "light" }}
    >
      <PublicHeader />
      <main className="mx-auto max-w-[920px] px-4 pt-12 pb-16 sm:px-6 md:pt-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#808080] hover:text-[#333333] transition-colors"
        >
          ← Volver al blog
        </Link>

        <header className="mt-8 border-b border-[#F2F1F1] pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#808080]">
            <span className="rounded-full border border-[#238C22]/30 bg-[#8BD38A]/15 px-3 py-1 font-sans font-medium text-[#238C22]">
              {article.category}
            </span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readingTimeMinutes} min de lectura</span>
          </div>

          <h1 className="mt-5 text-3xl font-medium leading-[1.12] tracking-tight text-[#333333] sm:text-4xl md:text-[48px]">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg font-light leading-relaxed text-[#5A5A5A]">
            {article.excerpt}
          </p>

          <p className="mt-6 text-xs text-[#808080]">
            Por <strong className="font-medium text-[#333333]">{article.author.name}</strong> —{" "}
            {article.author.role}
          </p>

          {article.coverImageUrl && (
            <div className="mt-8 overflow-hidden rounded-[30px] border border-[#E6E6E6]">
              <img
                src={article.coverImageUrl}
                alt={article.title}
                className="max-h-[460px] w-full object-cover"
              />
            </div>
          )}
        </header>

        <article className="mt-10 space-y-10">
          {article.sections.map((section, idx) => (
            <section key={`${section.heading}-${idx}`} className="space-y-4">
              {section.heading && (
                <h2 className="text-2xl sm:text-[28px] font-medium text-[#333333]">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base sm:text-lg font-light leading-relaxed text-[#5A5A5A]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>

        {/* Contextual CTA */}
        <div className="mt-14 rounded-[36px] bg-[#8BD38A] p-8 text-white sm:p-10">
          <h3 className="text-2xl font-black">¿Cuánto puedes ahorrar con factura local?</h3>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-white/95">
            Simula tu inversión mensual en pauta digital y descubre el ahorro fiscal real de tu
            empresa en segundos.
          </p>
          <Link
            href="/#calculadora"
            className="mt-6 inline-flex h-[42px] items-center justify-center rounded-full bg-white px-7 text-sm font-black text-[#238C22] transition-transform hover:scale-[1.02]"
          >
            Ir a la calculadora →
          </Link>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-[#F2F1F1] pt-12">
            <h3 className="mb-6 text-xl font-medium text-[#333333]">Artículos relacionados</h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="rounded-[30px] border border-[#D9D9D9] p-6 transition-all hover:border-[#238C22] hover:shadow-md"
                >
                  <span className="text-xs font-medium text-[#238C22]">{item.category}</span>
                  <h4 className="mt-2 text-lg font-medium text-[#333333]">{item.title}</h4>
                  <p className="mt-2 text-sm font-light text-[#808080] line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <UnifiedFooter />
    </div>
  );
}
