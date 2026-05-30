"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/shared/FadeIn";
import { WHATSAPP_URL } from "@/lib/constants";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    brand: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Bonjour, je souhaite demander un service.`,
      `Nom: ${formData.name}`,
      `Téléphone: ${formData.phone}`,
      `Marque véhicule: ${formData.brand}`,
      `Service: ${formData.service}`,
      formData.message ? `Message: ${formData.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FadeIn>
        <div className="glass-card p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Message envoyé !</h3>
          <p className="text-muted">
            Vous allez être redirigé vers WhatsApp. Nous vous répondrons dans les
            plus brefs délais.
          </p>
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn>
      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="name">Nom complet *</Label>
            <Input
              id="name"
              required
              placeholder="Votre nom"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Téléphone *</Label>
            <Input
              id="phone"
              type="tel"
              required
              placeholder="0XX XX XX XX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="brand">Marque du véhicule</Label>
            <Input
              id="brand"
              placeholder="Ex: Peugeot 308, Golf 7..."
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">Service souhaité</Label>
            <Input
              id="service"
              placeholder="Ex: Diagnostic, Suppression FAP..."
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            placeholder="Décrivez votre problème ou votre demande..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
        </div>

        <Button type="submit" size="lg" className="w-full">
          <Send className="w-4 h-4" />
          Envoyer via WhatsApp
        </Button>
      </form>
    </FadeIn>
  );
}
