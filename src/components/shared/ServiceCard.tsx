"use client";

import {
  Scan,
  AlertTriangle,
  Radio,
  Zap,
  Droplets,
  Settings,
  Code,
  Gauge,
  Filter,
  Wind,
  TrendingUp,
  MapPin,
  Navigation,
  Power,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/FadeIn";
import { WHATSAPP_URL } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  scan: Scan,
  error: AlertTriangle,
  sensor: Radio,
  actuator: Zap,
  injector: Droplets,
  adapt: Settings,
  code: Code,
  oil: Gauge,
  adblue: Droplets,
  fap: Filter,
  egr: Wind,
  tuning: TrendingUp,
  gps: MapPin,
  speed: Gauge,
  track: Navigation,
  cutoff: Power,
};

interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  showCta?: boolean;
}

export function ServiceCard({ service, index = 0, showCta = false }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Scan;

  return (
    <FadeIn delay={index * 0.08}>
      <Card className="h-full group">
        <CardHeader>
          <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-3 group-hover:bg-brand-red/20 group-hover:border-brand-red/40 transition-all">
            <Icon className="w-6 h-6 text-brand-red" />
          </div>
          <CardTitle>{service.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="mb-4">{service.description}</CardDescription>
          {showCta && (
            <Button asChild variant="outline" size="sm" className="w-full">
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Bonjour, je souhaite demander le service : ${service.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Demander ce service
              </a>
            </Button>
          )}
        </CardContent>
      </Card>
    </FadeIn>
  );
}

interface ServiceGridProps {
  services: ServiceItem[];
  showCta?: boolean;
}

export function ServiceGrid({ services, showCta = false }: ServiceGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {services.map((service, i) => (
        <ServiceCard key={service.title} service={service} index={i} showCta={showCta} />
      ))}
    </div>
  );
}
