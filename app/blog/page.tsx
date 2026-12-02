import type { Metadata } from "next";
import { PublicHeader } from "@/app/components/PublicHeader";
import { PartnersStrip } from "@/app/components/PartnersStrip";
import { UnifiedFooter } from "@/app/landing/components/UnifiedFooter";
import { getBlogArticles } from "@/lib/sanity/queries";
import { BlogListClient } from "./components/BlogListClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | AND Local Ads",
  description:
    "Conoce las últimas noticias de pauta digital, facturación local y optimización fiscal para empresas.",
};

export default async function BlogPage() {
  const articles = await getBlogArticles();

  return (
    <div
      className="font-zt-nature min-h-screen w-full bg-white text-[#333333]"
      style={{ colorScheme: "light" }}
    >
      <PublicHeader />
      <main>
        <BlogListClient articles={articles} />
        <PartnersStrip className="pt-20 pb-8" />
      </main>
      <UnifiedFooter />
    </div>
  );
}
