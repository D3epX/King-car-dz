import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { FadeIn } from "@/components/shared/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapSection } from "@/components/shared/MapSection";
import { Button } from "@/components/ui/button";
import {
  PHONE,
  PHONE_RAW,
  WHATSAPP_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  LOCATION,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact — Intervention rapide garantie",
  description:
    "Contactez King Car DZ pour une intervention rapide. Appelez le 0557 20 88 62 ou envoyez un message WhatsApp. Bechloul, Wilaya de Bouira.",
};

const contactMethods = [
  {
    icon: Phone,
    title: "Téléphone",
    value: PHONE,
    href: `tel:${PHONE_RAW}`,
    description: "Disponible 24h/24, 7j/7",
    primary: true,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Envoyer un message",
    href: WHATSAPP_URL,
    description: "Réponse rapide garantie",
    primary: false,
  },
  {
    icon: InstagramIcon,
    title: "Instagram",
    value: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
    description: "Suivez nos interventions",
    primary: false,
  },
  {
    icon: MapPin,
    title: "Localisation",
    value: LOCATION,
    href: "#map",
    description: "Zone d'intervention mobile",
    primary: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 circuit-bg opacity-30" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <FadeIn>
            <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
              Contactez-nous
            </h1>
            <p className="text-xl text-brand-red font-semibold mb-2">
              Intervention rapide garantie
            </p>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Appelez ou envoyez un message — nous intervenons chez vous dans les
              plus brefs délais.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {contactMethods.map((method, i) => {
              const Icon = method.icon;
              return (
                <FadeIn key={method.title} delay={i * 0.1}>
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`glass-card p-6 block h-full hover:border-brand-red/50 transition-all ${
                      method.primary ? "border-brand-red/30" : ""
                    }`}
                  >
                    <Icon className="w-8 h-8 text-brand-red mb-4" />
                    <h3 className="text-white font-semibold mb-1">{method.title}</h3>
                    <p className="text-white font-bold text-lg mb-1">{method.value}</p>
                    <p className="text-muted text-sm">{method.description}</p>
                  </a>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn className="text-center mb-8">
            <Button asChild size="xl" className="animate-pulse-glow">
              <a href={`tel:${PHONE_RAW}`}>
                <Phone className="w-5 h-5" />
                Appelez maintenant : {PHONE}
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <FadeIn>
              <h2 className="text-2xl font-bold text-white mb-2">
                Envoyez-nous un message
              </h2>
              <p className="text-muted mb-6">
                Remplissez le formulaire et nous vous contacterons via WhatsApp
                dans les plus brefs délais.
              </p>
              <ContactForm />
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Pourquoi nous contacter ?
                </h2>
                {[
                  {
                    title: "Diagnostic urgent",
                    desc: "Panne en route ou voyant moteur allumé — nous intervenons rapidement.",
                  },
                  {
                    title: "Devis gratuit",
                    desc: "Obtenez un devis transparent avant toute intervention.",
                  },
                  {
                    title: "Rendez-vous planifié",
                    desc: "Planifiez une intervention à domicile à l'heure qui vous convient.",
                  },
                  {
                    title: "Flotte entreprise",
                    desc: "Solutions GPS et diagnostic pour flottes de véhicules professionnels.",
                  },
                ].map((item) => (
                  <div key={item.title} className="glass-card p-5">
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-muted text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div id="map">
        <MapSection />
      </div>
    </>
  );
}
