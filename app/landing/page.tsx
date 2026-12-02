import { PublicHeader } from "@/app/components/PublicHeader";
import { HeroSection } from "./components/HeroSection";
import { ROICalculator } from "./components/ROICalculator";
import { ClientLogosCarousel } from "./components/ClientLogosCarousel";
import { UnifiedFooter } from "./components/UnifiedFooter";
import { getClientLogos, getSiteSettings, getTestimonials } from "@/lib/sanity/queries";

export const revalidate = 60;

export default async function LandingPage() {
  const [logos, testimonials, settings] = await Promise.all([
    getClientLogos(),
    getTestimonials(),
    getSiteSettings(),
  ]);

  return (
    <div
      className="font-zt-nature min-h-screen w-full bg-white text-[#333333]"
      style={{ colorScheme: "light" }}
    >
      <PublicHeader />
      <main>
        <HeroSection />
        <ROICalculator />
        <ClientLogosCarousel
          logos={logos}
          testimonials={testimonials}
          totalSavingsAmount={settings.totalSavingsAmount}
          activeClientsLabel={settings.activeClientsLabel}
        />
      </main>
      <UnifiedFooter />
    </div>
  );
}
