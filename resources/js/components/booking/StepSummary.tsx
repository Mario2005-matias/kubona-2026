import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { MessageCircle, CalendarDays, Clock, Users, User, Mail, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Salon } from "@/types/salon";
import type { BookingFormValues } from "@/hooks/use-booking-form";

interface StepSummaryProps {
  salon: Salon;
  values: BookingFormValues;
}

function getHoursDiff(checkIn: string, checkOut: string): number {
  const [hIn] = checkIn.split(":").map(Number);
  const [hOut] = checkOut.split(":").map(Number);
  return Math.max(hOut - hIn, 1);
}

export function StepSummary({ salon, values }: StepSummaryProps) {
  const hours = getHoursDiff(values.checkIn, values.checkOut);
  const subtotal = salon.pricePerHour * hours;
  const serviceFee = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Resumo da Reserva</h2>
        <p className="text-sm text-muted-foreground">Confira todos os detalhes antes de confirmar</p>
      </div>

      {/* Venue */}
      <Card>
        <CardContent className="p-4 flex items-center gap-4">
          <img
            src={salon.image}
            alt={salon.name}
            className="h-16 w-24 rounded-lg object-cover shrink-0"
          />
          <div>
            <p className="font-semibold text-card-foreground">{salon.name}</p>
            <p className="text-sm text-muted-foreground">{salon.location}</p>
          </div>
        </CardContent>
      </Card>

      {/* Details */}
      <Card>
        <CardContent className="p-4 space-y-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarDays className="h-4 w-4 text-primary" />
            <span className="font-medium text-card-foreground">
              {values.date ? format(values.date, "PPP", { locale: pt }) : "—"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" />
            <span className="font-medium text-card-foreground">
              {values.checkIn} — {values.checkOut} ({hours}h)
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4 text-primary" />
            <span className="font-medium text-card-foreground">{values.guests} pessoas</span>
          </div>
          <Separator />
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="h-4 w-4 text-primary" />
            <span className="font-medium text-card-foreground">{values.name}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4 text-primary" />
            <span className="font-medium text-card-foreground">{values.email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4 text-primary" />
            <span className="font-medium text-card-foreground">{values.phone}</span>
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card>
        <CardContent className="p-4 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Subtotal ({hours}h × AO{salon.pricePerHour})</span>
            <span className="font-medium text-card-foreground">AO{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Taxa de Serviço (10%)</span>
            <span className="font-medium text-card-foreground">AO{serviceFee.toLocaleString()}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between text-base font-bold">
            <span className="text-foreground">TOTAL</span>
            <span className="text-primary">AO{total.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      {/* WhatsApp info */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <MessageCircle className="h-4 w-4 text-primary" />
            Próximo Passo
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Clique em "Confirmar Reserva" e será redirecionado para o WhatsApp
            Kubona para finalizar a reserva com a nossa equipa.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export function buildWhatsAppUrl(salon: Salon, values: BookingFormValues): string {
  const hours = getHoursDiff(values.checkIn, values.checkOut);
  const subtotal = salon.pricePerHour * hours;
  const serviceFee = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee;
  const dateStr = values.date ? format(values.date, "dd/MM/yyyy") : "—";

  const message = [
    `Olá! Gostaria de confirmar uma reserva:`,
    `Espaço — ${salon.name}*`,
    `Localizado em ${salon.location}`,
    `Data: ${dateStr}`,
    `Horário: ${values.checkIn} — ${values.checkOut} (${hours}h)`,
    `Capacidade: ${values.guests} pessoas`,
    `Nome: ${values.name}`,
    `Email: ${values.email}`,
    `Telefone: ${values.phone}`,
    values.company ? `🏢 ${values.company}` : "",
    values.description ? `📝 ${values.description}` : "",
    ``,
    `Total: AO${total.toLocaleString()}*`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/244928170025?text=${encodeURIComponent(message)}`;
}
