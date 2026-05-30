"use client";

import { motion } from "framer-motion";
import { Scan, Cpu, Wifi } from "lucide-react";

export function EquipmentShowcase() {
  return (
    <div className="glass-card overflow-hidden aspect-video relative">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(224,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(224,0,0,0.15) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 h-full flex flex-col p-5 md:p-6">
        {/* Brand badges */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-lg bg-brand-red/20 border border-brand-red/40 text-brand-red text-xs font-bold tracking-wider">
              LAUNCH X431
            </span>
            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold tracking-wider">
              AUTEL MaxiSys
            </span>
          </div>
          <motion.div
            className="flex items-center gap-1.5 text-green-400 text-xs font-mono"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Wifi className="w-3.5 h-3.5" />
            OBD-II connecté
          </motion.div>
        </div>

        {/* Scanner devices visual */}
        <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
          {/* Tablet scanner */}
          <div className="bg-black/60 border border-brand-red/20 rounded-xl p-3 flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Scan className="w-4 h-4 text-brand-red" />
              <span className="text-[10px] text-muted font-mono uppercase">
                Launch X431 Pro
              </span>
            </div>
            <div className="flex-1 bg-zinc-950 rounded-lg p-2 font-mono text-[9px] md:text-[10px] overflow-hidden">
              <motion.p
                className="text-green-400 mb-0.5"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                &gt; ECU moteur... OK
              </motion.p>
              <p className="text-brand-red mb-0.5">&gt; Scan ABS...</p>
              <p className="text-yellow-400 mb-0.5">&gt; P0420 détecté</p>
              <p className="text-muted">&gt; 12 systèmes scannés</p>
            </div>
          </div>

          {/* Handheld scanner */}
          <div className="bg-black/60 border border-white/10 rounded-xl p-3 flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-white" />
              <span className="text-[10px] text-muted font-mono uppercase">
                Autel MaxiSys Elite
              </span>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-2">
              {["Moteur", "Transmission", "Airbag"].map((sys, i) => (
                <div key={sys} className="flex items-center gap-2">
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                  />
                  <span className="text-[10px] text-muted">{sys}</span>
                  <span className="text-[10px] text-green-400 ml-auto">OK</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scan line animation */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-red to-transparent"
          animate={{ top: ["20%", "80%", "20%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/90 to-transparent p-4 pt-8">
        <p className="text-white font-semibold">Équipement Launch / Autel</p>
        <p className="text-muted text-sm">Diagnostic toutes marques</p>
      </div>
    </div>
  );
}
