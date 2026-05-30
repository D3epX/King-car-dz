"use client";

import { Phone } from "lucide-react";
import { PHONE, PHONE_RAW } from "@/lib/constants";

export function StickyCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-brand-red border-t border-brand-red-dark shadow-[0_-4px_20px_rgba(224,0,0,0.4)]">
      <a
        href={`tel:${PHONE_RAW}`}
        className="flex items-center justify-center gap-3 py-3.5 px-4 text-white font-bold text-base"
        aria-label={`Appeler ${PHONE}`}
      >
        <Phone className="w-5 h-5 animate-pulse" />
        Appelez maintenant : {PHONE}
      </a>
    </div>
  );
}
