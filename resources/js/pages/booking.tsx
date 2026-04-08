// resources/js/Pages/Bookings/Create.tsx   (ou Booking.tsx — escolhe o nome que preferires)

import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { SALONS_DATA } from "@/data/salao"; // ou '@/data/salao' conforme o teu projeto
import { useBookingForm } from "@/hooks/use-booking-form";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { StepVenue } from "@/components/booking/StepVenue";
import { StepSchedule } from "@/components/booking/StepSchedule";
import { StepUserData } from "@/components/booking/StepUserData";
import { StepSummary, buildWhatsAppUrl } from "@/components/booking/StepSummary";

interface Props {
  id: string;
}

export default function Booking({ id }: Props) {
  const salon = SALONS_DATA.find((s) => s.id === id);

  const { form, currentStep, totalSteps, nextStep, prevStep } = useBookingForm();

  if (!salon) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <Card>
          <CardContent className="py-12 text-center space-y-4">
            <p className="text-lg font-medium text-card-foreground">Salão não encontrado</p>
            <Button asChild>
              <Link href="/saloes">
                <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isLastStep = currentStep === totalSteps - 1;

  const handleConfirm = () => {
    const values = form.getValues();
    const url = buildWhatsAppUrl(salon, values);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-dvh bg-background">
      {/* Header — exatamente igual */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/salons/${salon.id}`}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
            </Link>
          </Button>
          <span className="text-sm font-medium text-muted-foreground">
            Passo {currentStep + 1} de {totalSteps}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 md:py-10">
        {/* Step indicator — igual */}
        <div className="mb-8">
          <StepIndicator currentStep={currentStep} />
        </div>

        {/* Form — igual */}
        <Form {...form}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
            {currentStep === 0 && <StepVenue salon={salon} />}
            {currentStep === 1 && <StepSchedule form={form} />}
            {currentStep === 2 && <StepUserData form={form} />}
            {currentStep === 3 && <StepSummary salon={salon} values={form.getValues()} />}

            {/* Navigation — exatamente igual */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-border">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" /> Voltar
              </Button>

              {isLastStep ? (
                <Button
                  type="button"
                  onClick={handleConfirm}
                  className="gap-2 bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="h-4 w-4" /> Confirmar via WhatsApp
                </Button>
              ) : (
                <Button type="button" onClick={nextStep} className="gap-2">
                  Próximo <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </form>
        </Form>
      </main>
    </div>
  );
}
