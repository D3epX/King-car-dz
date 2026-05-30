import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { BrandMarquee } from "@/components/shared/BrandMarquee";
import { MapSection } from "@/components/shared/MapSection";
import { CTASection } from "@/components/shared/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="py-8 border-y border-brand-red/10">
        <div className="container mx-auto px-4 mb-4">
          <p className="text-center text-muted text-sm uppercase tracking-widest">
            Toutes marques supportées
          </p>
        </div>
        <BrandMarquee />
      </section>
      <ServicesPreview />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
      <MapSection />
    </>
  );
}
