import type { Metadata } from "next";
import { Scan, Trash2, MapPin } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { ServiceGrid } from "@/components/shared/ServiceCard";
import { CTASection } from "@/components/shared/CTASection";
import {
  SCANNER_SERVICES,
  SUPPRESSION_SERVICES,
  GPS_SERVICES,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services — Scanner, Suppression & GPS",
  description:
    "Découvrez tous nos services : diagnostic scanner OBD complet, suppression FAP/EGR/AdBlue, tuning Stage 1 et installation GPS avec géolocalisation temps réel.",
};

const sections = [
  {
    id: "scanner",
    icon: Scan,
    title: "Scanner Auto",
    subtitle: "Diagnostic électronique complet — toutes marques",
    services: SCANNER_SERVICES,
  },
  {
    id: "suppression",
    icon: Trash2,
    title: "Suppression & Tuning",
    subtitle: "Optimisation moteur et suppression systèmes",
    services: SUPPRESSION_SERVICES,
  },
  {
    id: "gps",
    icon: MapPin,
    title: "Installation GPS",
    subtitle: "Géolocalisation et sécurité véhicule",
    services: GPS_SERVICES,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
              Nos services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
              Expertise complète en diagnostic auto
            </h1>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Scanner professionnel Launch/Autel, suppression systèmes et
              installation GPS — intervention mobile chez vous.
            </p>
          </FadeIn>
        </div>
      </section>

      {sections.map((section, index) => {
        const Icon = section.icon;
        return (
          <section
            key={section.id}
            id={section.id}
            className={`py-16 md:py-20 ${index % 2 === 1 ? "bg-white/[0.02]" : ""}`}
          >
            <div className="container mx-auto px-4">
              <FadeIn className="mb-10">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-brand-red" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      {section.title}
                    </h2>
                    <p className="text-muted">{section.subtitle}</p>
                  </div>
                </div>
                <div className="section-divider mt-6" />
              </FadeIn>
              <ServiceGrid services={section.services} showCta />
            </div>
          </section>
        );
      })}

      <CTASection
        title="Un service vous intéresse ?"
        subtitle="Contactez-nous pour un devis gratuit — intervention rapide garantie"
      />
    </>
  );
}
