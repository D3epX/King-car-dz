"use client";

import { motion } from "framer-motion";
import { Phone, CheckCircle, Smartphone, Car, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PHONE, PHONE_RAW, HIGHLIGHT_BADGES } from "@/lib/constants";

const badgeIcons = {
  mobile: Smartphone,
  brands: Car,
  fast: Zap,
};

function OBDScannerVisual() {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <motion.div
        className="glass-card p-6 relative overflow-hidden"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-muted font-mono">LAUNCH X431</span>
            <motion.span
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
          <div className="bg-black/60 rounded-lg p-4 mb-4 font-mono text-xs">
            <motion.div
              className="text-green-400 mb-1"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              &gt; Connexion OBD-II... OK
            </motion.div>
            <div className="text-brand-red mb-1">&gt; Scan ECU moteur...</div>
            <div className="text-yellow-400 mb-1">&gt; P0420 — Catalyseur</div>
            <div className="text-yellow-400 mb-1">&gt; P2002 — FAP colmaté</div>
            <motion.div
              className="text-green-400"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              &gt; Diagnostic terminé ✓
            </motion.div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["ECU", "ABS", "Airbag"].map((sys) => (
              <div
                key={sys}
                className="bg-brand-red/10 border border-brand-red/20 rounded-lg py-2 text-center text-xs text-brand-red font-semibold"
              >
                {sys}
              </div>
            ))}
          </div>
        </div>
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-red to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-red/20 rounded-full blur-2xl" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-brand-red/10 rounded-full blur-xl" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 circuit-bg opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 text-sm">
              Service mobile 24/7 — Bouira et environs
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Le diagnostic auto{" "}
              <span className="text-brand-red">professionnel</span>
              <br />
              — chez vous
            </h1>

            <p className="arabic-text text-2xl md:text-3xl text-brand-red/90 font-semibold mb-6">
              نأتي إليك أينما كنت
            </p>

            <p className="text-muted text-lg mb-8 max-w-lg">
              King Car DZ — spécialiste mobile en diagnostic électronique
              automobile. Nous intervenons à votre domicile, sur votre lieu de
              travail ou en bord de route, partout dans la wilaya de Bouira.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {HIGHLIGHT_BADGES.map((badge) => {
                const Icon = badgeIcons[badge.icon as keyof typeof badgeIcons];
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2"
                  >
                    <CheckCircle className="w-4 h-4 text-brand-red" />
                    <Icon className="w-4 h-4 text-muted" />
                    <span className="text-sm text-white font-medium">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <Button asChild size="xl" className="animate-pulse-glow">
              <a href={`tel:${PHONE_RAW}`}>
                <Phone className="w-5 h-5" />
                Appelez maintenant : {PHONE}
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <OBDScannerVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
