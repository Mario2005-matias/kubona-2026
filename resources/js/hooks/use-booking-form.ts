import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const bookingSchema = z.object({
  date: z.date({ required_error: "Selecione uma data" }),
  checkIn: z.string().min(1, "Selecione o horário de check-in"),
  checkOut: z.string().min(1, "Selecione o horário de check-out"),
  guests: z.number().min(1, "Mínimo 1 pessoa").max(1000, "Máximo 1000 pessoas"),
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  phone: z.string().trim().min(9, "Telefone inválido").max(20),
  company: z.string().trim().max(100).optional(),
  description: z.string().trim().max(500, "Máximo 500 caracteres").optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export function useBookingForm() {
  const [currentStep, setCurrentStep] = useState(0);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      checkIn: "08:00",
      checkOut: "18:00",
      guests: 150,
      name: "",
      email: "",
      phone: "",
      company: "",
      description: "",
    },
  });

  const totalSteps = 4;

  const canGoNext = async () => {
    if (currentStep === 0) return true;
    if (currentStep === 1) {
      return form.trigger(["date", "checkIn", "checkOut", "guests"]);
    }
    if (currentStep === 2) {
      return form.trigger(["name", "email", "phone"]);
    }
    return true;
  };

  const nextStep = async () => {
    const valid = await canGoNext();
    if (valid && currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  return { form, currentStep, setCurrentStep, totalSteps, nextStep, prevStep };
}
