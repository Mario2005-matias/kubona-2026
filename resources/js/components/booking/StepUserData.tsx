import { User, Mail, Phone, Building2, FileText } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { BookingFormValues } from "@/hooks/use-booking-form";

interface StepUserDataProps {
  form: UseFormReturn<BookingFormValues>;
}

export function StepUserData({ form }: StepUserDataProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Seus Dados</h2>
        <p className="text-sm text-muted-foreground">Preencha as informações para a reserva</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" /> Nome Completo
              </FormLabel>
              <FormControl>
                <Input placeholder="Seu nome" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> Email
              </FormLabel>
              <FormControl>
                <Input type="email" placeholder="seu@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> Telefone
              </FormLabel>
              <FormControl>
                <Input type="tel" placeholder="+244 900 000 000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" /> Empresa (opcional)
              </FormLabel>
              <FormControl>
                <Input placeholder="Nome da empresa" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" /> Descrição do Evento (opcional)
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Descreva brevemente o evento que pretende realizar..."
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
