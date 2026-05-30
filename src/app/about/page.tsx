import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { CTASection } from "@/components/shared/CTASection";
import { EquipmentShowcase } from "@/components/about/EquipmentShowcase";
import { Button } from "@/components/ui/button";
import { STATS, LOCATION, PHONE, PHONE_RAW } from "@/lib/constants";

export const metadata: Metadata = {
  title: "À propos — Expert diagnostic mobile",
  description:
    "King Car DZ, expert en diagnostic automobile mobile à Bechloul, Bouira. Équipement Launch/Autel, +500 clients satisfaits, disponible 24h/24.",
};

const coverageZones = [
  "Wilaya de Bouira",
  "Lakhdaria",
  "M'Chedallah",
  "Sour El Ghozlane",
  "Aïn Bessem",
  "Boukram",
  "Haizer",
  "El Adjiba",
  "Wilayas avoisinantes",
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1625047509248-ec889cbff12f?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <FadeIn className="max-w-3xl">
            <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
              À propos
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-6">
              L&apos;expert mobile qui vient{" "}
              <span className="text-brand-red">chez vous</span>
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-4">
              King Car DZ est né d&apos;une conviction simple : le diagnostic
              automobile professionnel ne devrait pas exiger de se déplacer en
              garage. Nous apportons l&apos;expertise et l&apos;équipement des
              grandes concessions directement à votre porte.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Basés à Bechloul dans la wilaya de Bouira, nous intervenons sur
              toute la région et les wilayas avoisinantes, 24 heures sur 24, 7
              jours sur 7.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
                Équipement professionnel
              </span>
              <h2 className="text-3xl font-bold text-white mt-2 mb-6">
                Launch & Autel — La référence mondiale
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                Nous utilisons les mêmes outils de diagnostic que les
                concessions officielles : scanners Launch X431 et Autel MaxiSys.
                Couverture complète de toutes les marques européennes, asiatiques
                et américaines.
              </p>
              <ul className="space-y-3">
                {[
                  "Scanner Launch X431 Pro",
                  "Autel MaxiSys Elite",
                  "Programmation injecteurs",
                  "Test actionneurs en temps réel",
                  "Reprogrammation calculateur",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted">
                    <span className="w-2 h-2 rounded-full bg-brand-red shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.2}>
              <EquipmentShowcase />
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center mb-10">
            <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
              Zone de couverture
            </span>
            <h2 className="text-3xl font-bold text-white mt-2 mb-4">
              Nous intervenons partout
            </h2>
            <p className="text-muted flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-brand-red" />
              {LOCATION}
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="glass-card p-8 max-w-2xl mx-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {coverageZones.map((zone) => (
                  <div
                    key={zone}
                    className="flex items-center gap-2 text-muted text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" />
                    {zone}
                  </div>
                ))}
              </div>
              <div className="section-divider my-6" />
              <p className="text-center text-muted text-sm">
                Vous êtes hors zone ? Contactez-nous — nous étudions chaque demande.
              </p>
              <div className="flex justify-center mt-6">
                <Button asChild>
                  <a href={`tel:${PHONE_RAW}`}>
                    <Phone className="w-4 h-4" />
                    {PHONE}
                  </a>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTASection />
    </>
  );
}
