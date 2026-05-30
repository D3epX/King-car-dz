"use client";

import { CAR_BRANDS } from "@/lib/constants";

export function BrandMarquee() {
  const brands = [...CAR_BRANDS, ...CAR_BRANDS];

  return (
    <div className="relative overflow-hidden py-6">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="flex animate-marquee whitespace-nowrap">
        {brands.map((brand, i) => (
          <div
            key={`${brand}-${i}`}
            className="mx-8 flex items-center gap-2 text-muted/60 hover:text-white transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-brand-red/50" />
            <span className="text-lg font-semibold tracking-wider uppercase">
              {brand}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
