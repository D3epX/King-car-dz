"use client";

import { Star, Quote } from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
            Ce que disent nos clients
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-brand-red text-brand-red" />
            ))}
            <span className="text-white font-semibold ml-2">5.0 / 5</span>
          </div>
          <p className="text-muted">Basé sur les avis Google de nos clients</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <FadeIn key={testimonial.name} delay={i * 0.1}>
              <Card className="h-full">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-brand-red/30 mb-4" />
                  <p className="text-muted leading-relaxed mb-4 italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold">{testimonial.name}</p>
                      <p className="text-muted-dark text-sm">{testimonial.location}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-4 h-4 fill-brand-red text-brand-red"
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
