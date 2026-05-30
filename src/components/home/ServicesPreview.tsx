"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { Button } from "@/components/ui/button";
import { SERVICE_CATEGORIES } from "@/lib/constants";

export function ServicesPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
            Nos services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
            Expertise complète en diagnostic auto
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Scanner professionnel, suppression systèmes et installation GPS —
            tout depuis chez vous.
          </p>
        </FadeIn>

        <div className="space-y-16">
          {SERVICE_CATEGORIES.map((category, catIndex) => (
            <FadeIn key={category.id} delay={catIndex * 0.1}>
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {category.title}
                    </h3>
                    <p className="text-muted">{category.subtitle}</p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href={category.href}>
                      Voir tout
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.services.slice(0, 4).map((service, i) => (
                    <ServiceCard key={service.title} service={service} index={i} />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
