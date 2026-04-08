import { memo } from "react";
import { Star, MapPin, Users, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Salon } from "@/types/salon";
import { SALON_TYPE_LABELS, SERVICE_LABELS } from "@/types/salon";

const TYPE_COLORS: Record<string, string> = {
  casamento: "bg-orange-500",
  conferencia: "bg-blue-500",
  festa: "bg-pink-500",
  corporativo: "bg-emerald-500",
  "ao-ar-livre": "bg-teal-500",
  estudio: "bg-purple-500",
};

const MAX_VISIBLE_SERVICES = 3;

export const SalonCard = memo(function SalonCard({ salon }: { salon: Salon }) {
  const visibleServices = salon.services.slice(0, MAX_VISIBLE_SERVICES);
  const extraCount = salon.services.length - MAX_VISIBLE_SERVICES;

  return (
    <article className="group glass-card rounded-2xl overflow-hidden card-hover">
      {/* Image */}
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={salon.image}
          alt={salon.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Type badge */}
        <span
          className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-semibold text-white ${TYPE_COLORS[salon.type] ?? "bg-primary"}`}
        >
          {SALON_TYPE_LABELS[salon.type]}
        </span>
        {/* Favourite */}
        <button
          aria-label="Adicionar aos favoritos"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
        >
          <Heart className="h-4 w-4 text-muted-foreground" />
        </button>
        {/* Price */}
        <span className="absolute bottom-3 right-3 rounded-lg bg-background/90 px-2.5 py-1 text-sm font-semibold text-primary backdrop-blur-sm">
          AO {salon.pricePerHour}/hora
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        {/* Title + rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-tight text-foreground">
            {salon.name}
          </h3>
          <div className="flex shrink-0 items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-medium text-foreground">{salon.rating}</span>
            <span className="text-muted-foreground">({salon.reviewCount})</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-1">{salon.description}</p>

        {/* Location + capacity */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {salon.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> Até {salon.capacity} pessoas
          </span>
        </div>

        {/* Services */}
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleServices.map((svc) => (
            <Badge key={svc} variant="secondary" className="text-xs font-normal">
              {SERVICE_LABELS[svc]}
            </Badge>
          ))}
          {extraCount > 0 && (
            <Badge variant="outline" className="text-xs font-normal">
              +{extraCount}
            </Badge>
          )}
        </div>
      </div>
    </article>
  );
});
