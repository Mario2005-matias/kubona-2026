import { useState, useEffect } from 'react'
import { Link } from '@inertiajs/react'
import {
  ArrowLeft,
  Star,
  MapPin,
  Users,
  Heart,
  Clock,
  Share2,
  CheckCircle2,
  X,
  ArrowRight,
} from 'lucide-react'

import { SALONS_DATA } from '@/data/salao'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Footer } from '@/components/layout/footer'

const TYPE_COLORS: Record<string, string> = {
  casamento: 'bg-amber-600',
  conferencia: 'bg-indigo-600',
  festa: 'bg-rose-600',
  corporativo: 'bg-emerald-600',
  'ao-ar-livre': 'bg-cyan-600',
  estudio: 'bg-violet-600',
}

export default function SalaoDetalhes({ id }: { id: string }) {
  const [venue, setVenue] = useState<any>(null)
  const [relatedVenues, setRelatedVenues] = useState<any[]>([])
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)

  useEffect(() => {
    const found = SALONS_DATA.find((v) => v.id === id)
    setVenue(found)
    if (found) {
      const related = SALONS_DATA.filter(
        (v) => v.type === found.type && v.id !== found.id
      ).slice(0, 3)
      setRelatedVenues(related)
    }
  }, [id])

  console.log(venue)

  // Galeria completa (hero + thumbnails)
  const galleryImages = [
    venue?.image || '',
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1565043669320-4e3ba8880f42?w=1200&auto=format&fit=crop',
  ].filter(Boolean)

  // Reviews mock (podes mover para SALONS_DATA no futuro)
  const mockReviews = [
    {
      id: 1,
      name: 'Ana Silva',
      rating: 5,
      comment:
        'O espaço é absolutamente mágico! Realizamos nosso casamento aqui e foi perfeito. Equipa super profissional e o jardim é de sonho.',
      date: '15 Mar 2025',
    },
    {
      id: 2,
      name: 'João Mendes',
      rating: 5,
      comment:
        'Ideal para eventos corporativos. Sala ampla, excelente som e estacionamento fácil. Recomendo 100%.',
      date: '02 Fev 2025',
    },
    {
      id: 3,
      name: 'Maria Costa',
      rating: 4,
      comment:
        'Muito bonito e bem localizado. Só faltou um pouco mais de luz natural na parte da tarde.',
      date: '20 Jan 2025',
    },
  ]

  if (!venue) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Card className="w-full max-w-md border-none shadow-xl">
          <CardContent className="p-10 text-center space-y-6">
            <h2 className="text-2xl font-semibold">Salão não encontrado</h2>
            <p className="text-muted-foreground">
              O espaço que procura não está disponível ou foi removido.
            </p>
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/saloes">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Voltar à lista
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        {/* Header premium */}
        <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <Button variant="ghost" size="sm" asChild className="gap-1.5">
                <Link href="/saloes">
                  <ArrowLeft className="h-4 w-4" />
                  Voltar
                </Link>
              </Button>

              <div className="flex items-center gap-3">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Adicionar aos favoritos</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Partilhar</TooltipContent>
                </Tooltip>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* Hero Image */}
          <div className="overflow-hidden rounded-3xl border bg-card shadow-2xl relative">
            <div className="aspect-21/9 relative">
              <img
                src={venue.image}
                alt={venue.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                <Badge
                  className={`${TYPE_COLORS[venue.type]} border-none px-5 py-2 text-xs font-medium uppercase tracking-widest`}
                >
                  {venue.type.charAt(0).toUpperCase() + venue.type.slice(1)}
                </Badge>
                <h1 className="mt-4 text-3xl md:text-4xl font-bold leading-tight">
                  {venue.name}
                </h1>
                <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-white/90">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    {venue.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Até {venue.capacity} pessoas
                  </div>
                  {venue.rating && (
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                      <span className="font-semibold">{venue.rating}</span>
                      <span className="text-sm">({venue.reviewCount || '—'})</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Coluna principal */}
            <div className="lg:col-span-2 space-y-14">
              {/* Descrição */}
              <section>
                <h2 className="text-3xl font-semibold tracking-tight">Sobre o espaço</h2>
                <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                  {venue.description}
                </p>
              </section>

              {/* Galeria com múltiplas fotos */}
              <section>
                <h2 className="text-3xl font-semibold tracking-tight mb-5 -mt-10">Galeria</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className="group aspect-video overflow-hidden rounded-2xl border cursor-pointer hover:border-primary transition-all duration-300"
                    >
                      <img
                        src={img}
                        alt={`Galeria ${idx + 1}`}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-500"
                      />
                    </div>
                  ))}
                </div>
              </section>

              <Separator />

              {/* Serviços */}
              <section>
                <h2 className="text-xl font-semibold tracking-tight">Serviços incluídos</h2>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {venue.services?.map((service: string) => (
                    <div
                      key={service}
                      className="flex items-center gap-4 rounded-2xl border bg-card p-5 hover:shadow transition-all"
                    >
                      <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                      <span className="font-medium">{service}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* <Separator /> */}

              {/* Reviews */}
              {/* <section>
                <h2 className="text-3xl font-semibold tracking-tight mb-6">O que os clientes dizem</h2>
                <div className="space-y-8">
                  {mockReviews.map((review) => (
                    <Card key={review.id} className="p-8 border-none shadow-sm">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-6 w-6 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <p className="mt-5 text-lg italic text-muted-foreground">
                        “{review.comment}”
                      </p>
                      <p className="mt-6 font-medium">{review.name}</p>
                    </Card>
                  ))}
                </div>
              </section> */}

              <Separator />

              {/* Mapa interativo */}
              <section>
                <h2 className="text-3xl font-semibold tracking-tight mb-6">Localização</h2>
                <div className="overflow-hidden rounded-3xl border shadow-inner">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3115.0!2d-9.388!3d38.802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1932a5f0e0a5b5%3A0x7b0e5f5f5f5f5f5f!2sSintra%2C+Portugal!5e0!3m2!1spt-PT!2spt!4v1730000000000"
                    width="100%"
                    height="420"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <p className="mt-4 flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  {venue.location}, Portugal
                </p>
              </section>

              {/* Espaços semelhantes */}
              {relatedVenues.length > 0 && (
                <>
                  <Separator />
                  <section>
                    <h2 className="text-3xl font-semibold tracking-tight mb-6">Espaços semelhantes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {relatedVenues.map((related) => (
                        <Link
                          key={related.id}
                          href={`/saloes/${related.id}`}
                          className="group block overflow-hidden rounded-3xl border bg-card transition-all hover:-translate-y-1 hover:shadow-2xl"
                        >
                          <div className="aspect-16/10 overflow-hidden">
                            <img
                              src={related.image}
                              alt={related.name}
                              className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-500"
                            />
                          </div>
                          <div className="p-6">
                            <h3 className="font-semibold text-xl">{related.name}</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                              €{related.pricePerHour}/hora • {related.location}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>

            {/* Sidebar de reserva (sticky) */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <Card className="border-none shadow-2xl overflow-hidden">
                  <CardHeader className="pb-6">
                    <div className="flex items-baseline justify-between">
                      <CardTitle className="text-4xl font-bold text-primary">
                        AO {venue.pricePerHour}
                        <span className="text-base font-normal text-muted-foreground">/hora</span>
                      </CardTitle>
                      {venue.rating && (
                        <div className="flex items-center gap-1 text-xl">
                          <Star className="h-6 w-6 fill-amber-400 text-amber-400" />
                          {venue.rating}
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-8">
                    <div className="space-y-5 text-base">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Capacidade</span>
                        <span className="font-medium">{venue.capacity} pessoas</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duração mínima</span>
                        <span className="inline-flex items-center gap-2 font-medium">
                          <Clock className="h-5 w-5" /> 2 horas
                        </span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between text-2xl font-semibold">
                      <span>Estimativa (2h)</span>
                      <span>AO {venue.pricePerHour * 2}</span>
                    </div>

                    <div className="pt-4 space-y-3">
                      <Button size="default" className="w-full text-base h-12">
                        <Link href={`/booking/${venue.id}`}>Reservar Agora</Link>
                      </Button>
                      {/* <Button
                        variant="outline"
                        size="lg"
                        className="w-full  text-base h-12"
                      >
                        Contactar proprietário
                      </Button> */}
                    </div>

                    <p className="text-center text-xs text-muted-foreground">
                      Sem compromisso • Cancelamento grátis até 48h antes
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>

        {/* Modal Galeria (full screen + navegação) */}
        {selectedImageIndex !== null && (
          <div
            className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImageIndex(null)}
          >
            <div
              className="relative max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute -top-5 -right-5 z-10 bg-white dark:bg-slate-900 text-black dark:text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform"
              >
                <X className="h-7 w-7" />
              </button>

              <img
                src={galleryImages[selectedImageIndex]}
                alt="Imagem ampliada"
                className="max-h-[88vh] w-full object-contain rounded-3xl"
              />

              {/* Navegação */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-6">
                <button
                  onClick={() =>
                    setSelectedImageIndex(
                      (prev) => (prev! - 1 + galleryImages.length) % galleryImages.length
                    )
                  }
                  className="bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-black dark:text-white p-4 rounded-full shadow-xl transition-all"
                >
                  <ArrowLeft className="h-6 w-6" />
                </button>

                <button
                  onClick={() =>
                    setSelectedImageIndex((prev) => (prev! + 1) % galleryImages.length)
                  }
                  className="bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-black dark:text-white p-4 rounded-full shadow-xl transition-all"
                >
                  <ArrowRight className="h-6 w-6" />
                </button>
              </div>

              {/* Contador */}
              <div className="absolute bottom-8 right-8 text-white/70 font-mono text-sm">
                {selectedImageIndex + 1} / {galleryImages.length}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer/>
    </TooltipProvider>
  )
}
