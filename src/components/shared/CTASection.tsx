"use client";

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, PHONE_RAW, WHATSAPP_URL } from "@/lib/constants";
import { FadeIn } from "@/components/shared/FadeIn";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export function CTASection({
  title = "Besoin d'une intervention ?",
  subtitle = "Appelez-nous maintenant — disponible 24h/24, 7j/7",
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-red/5 via-transparent to-brand-red/5" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
                {title}
              </h2>
              <p className="text-muted mb-8 text-lg">{subtitle}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="xl">
                  <a href={`tel:${PHONE_RAW}`}>
                    <Phone className="w-5 h-5" />
                    {PHONE}
                  </a>
                </Button>
                <Button asChild variant="whatsapp" size="xl">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    💬 WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
