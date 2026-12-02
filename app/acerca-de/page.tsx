import type { Metadata } from "next";
import { PublicHeader } from "@/app/components/PublicHeader";
import { UnifiedFooter } from "@/app/landing/components/UnifiedFooter";
import { AcercaHero } from "./components/AcercaHero";
import { FaqAccordion } from "./components/FaqAccordion";
import { ClientTestimonialsGrid } from "./components/ClientTestimonialsGrid";
import { getFaqs, getTestimonials } from "@/lib/sanity/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Acerca de | AND Local Ads",
  description:
    "Conoce la historia de AND Local Ads, preguntas frecuentes sobre facturación local y lo que dicen nuestros clientes.",
};

export default async function AcercaDePage() {
  const [faqs, testimonials] = await Promise.all([getFaqs(), getTestimonials()]);
  return (
    <div
      className="font-zt-nature min-h-screen w-full bg-white text-[#333333]"
      style={{ colorScheme: "light" }}
    >
      <PublicHeader />

      <main>
        <AcercaHero />

        {/* Floating White Sheet: FAQ + Client Grid (Figma #21:338) */}
        <section className="relative z-10 -mt-8 px-3 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1360px] rounded-[36px] md:rounded-[60px] bg-white px-6 py-14 shadow-[11px_16px_46px_0px_rgba(0,0,0,0.1)] sm:px-12 md:px-16 md:py-20">
            {/* Preguntas Frecuentes */}
            <div className="mb-12 text-center">
              <h1 className="text-2xl sm:text-[32px] font-medium text-[#333333]">
                Preguntas frecuentes
              </h1>
              <p className="mt-1.5 text-sm sm:text-base font-light text-[#333333]/80">
                Resuelve tus dudas sobre cómo nacionalizar tu pauta digital
              </p>
            </div>

            <FaqAccordion items={faqs} />

            {/* Conoce lo que dicen nuestros clientes (Figma #21:348 + interactive expandable 3x2 grid) */}
            <div className="mt-20 md:mt-28">
              <h2 className="mb-12 text-center text-3xl sm:text-4xl md:text-[48px] font-medium tracking-tight text-[#333333]">
                conoce lo que dicen nuestros clientes
              </h2>

              <ClientTestimonialsGrid testimonials={testimonials} />
            </div>
          </div>
        </section>
      </main>

      <UnifiedFooter />
    </div>
  );
}
