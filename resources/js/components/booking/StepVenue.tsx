import { Star, MapPin, Users, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Salon } from "@/types/salon";
import { SALON_TYPE_LABELS, SERVICE_LABELS } from "@/types/salon";

interface StepVenueProps {
  salon: Salon;
}

export function StepVenue({ salon }: StepVenueProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Confirmar Espaço</h2>
        <p className="text-sm text-muted-foreground">Verifique os detalhes do espaço selecionado</p>
      </div>

      <Card className="overflow-hidden">
        <div className="aspect-video sm:aspect-21/9 overflow-hidden">
          <img src={salon.image} alt={salon.name} className="h-full w-full object-cover" />
        </div>
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-card-foreground">{salon.name}</h3>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {salon.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> Até {salon.capacity} pessoas
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">€{salon.pricePerHour}<span className="text-sm font-normal text-muted-foreground">/hora</span></p>
              <div className="flex items-center gap-1 text-sm mt-1">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-card-foreground">{salon.rating}</span>
                <span className="text-muted-foreground">({salon.reviewCount} avaliações)</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{SALON_TYPE_LABELS[salon.type]}</Badge>
            {salon.services.map((svc) => (
              <Badge key={svc} variant="outline" className="gap-1">
                <CheckCircle2 className="h-3 w-3 text-primary" />
                {SERVICE_LABELS[svc]}
              </Badge>
            ))}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{salon.description}</p>
        </CardContent>
      </Card>
    </div>
  );
}
