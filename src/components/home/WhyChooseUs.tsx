"use client";

import {
  Award,
  Wrench,
  Home,
  Clock,
  DollarSign,
} from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap = {
  certificate: Award,
  tools: Wrench,
  home: Home,
  clock: Clock,
  price: DollarSign,
};

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&q=80')`,
        }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn className="text-center mb-12">
          <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
            Pourquoi nous choisir
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
            La référence du diagnostic mobile
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Équipement professionnel, technicien certifié et service disponible
            à toute heure.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <FadeIn key={item.title} delay={i * 0.1}>
                <Card className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-2xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-brand-red" />
                    </div>
                    <h3 className="text-white font-bold mb-2">{item.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
