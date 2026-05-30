import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { StickyCallBar } from "@/components/layout/StickyCallBar";

export const metadata: Metadata = {
  title: {
    default: "King Car DZ — Diagnostic Auto Mobile 24/7 | Bouira",
    template: "%s | King Car DZ",
  },
  description:
    "King Car DZ — Service mobile de diagnostic automobile professionnel à Bechloul, Bouira. Scanner OBD, suppression FAP/EGR/AdBlue, tuning Stage 1, GPS. Disponible 24h/24. Appelez : 0557 20 88 62",
  keywords: [
    "diagnostic auto Bouira",
    "scanner auto Algérie",
    "diagnostic mobile",
    "King Car DZ",
    "suppression FAP",
    "suppression EGR",
    "tuning Stage 1",
    "GPS voiture Algérie",
    "diagnostic électronique",
    "تشخيص السيارات",
    "فحص السيارات بويرة",
  ],
  authors: [{ name: "King Car DZ" }],
  openGraph: {
    title: "King Car DZ — Diagnostic Auto Mobile 24/7",
    description:
      "Service mobile de diagnostic automobile professionnel. Nous venons chez vous, 24h/24, 7j/7 — Bouira et environs.",
    locale: "fr_DZ",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased circuit-bg min-h-screen">
        <Navbar />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <WhatsAppButton />
        <StickyCallBar />
      </body>
    </html>
  );
}
