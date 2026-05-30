import Link from "next/link";
import { Phone, MapPin, Crown } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import {
  PHONE,
  PHONE_RAW,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  LOCATION,
  NAV_LINKS,
  WHATSAPP_URL,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-brand-red/20 bg-black/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-brand-red flex items-center justify-center">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-white text-lg">KING CAR</span>
                <span className="text-brand-red font-bold text-lg ml-1">DZ</span>
              </div>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Service mobile de diagnostic automobile professionnel. Nous venons
              chez vous, 24h/24, 7j/7.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-brand-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted text-sm">
              <li>Scanner & Diagnostic</li>
              <li>Suppression & Tuning</li>
              <li>Installation GPS</li>
              <li>Intervention mobile 24/7</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${PHONE_RAW}`}
                  className="flex items-center gap-2 text-muted text-sm hover:text-brand-red transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-red shrink-0" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted text-sm hover:text-brand-red transition-colors"
                >
                  <span className="text-brand-red text-base">💬</span>
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted text-sm hover:text-brand-red transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-brand-red shrink-0" />
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted text-sm">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                {LOCATION}
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-muted text-xs">
          <p>© {new Date().getFullYear()} King Car DZ. Tous droits réservés.</p>
          <p>Diagnostic auto mobile — Bouira & environs</p>
        </div>
      </div>
    </footer>
  );
}
