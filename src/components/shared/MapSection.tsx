"use client";

import { MapPin, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { LOCATION, MAP_EMBED_URL, MAP_LINK_URL } from "@/lib/constants";

export function MapSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Notre zone d&apos;intervention
          </h2>
          <p className="text-muted flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-brand-red" />
            {LOCATION}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="glass-card overflow-hidden h-64 md:h-96">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="King Car DZ - Bechloul, Bouira"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="text-center mt-4">
            <a
              href={MAP_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand-red transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Ouvrir Bechloul sur Google Maps
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
