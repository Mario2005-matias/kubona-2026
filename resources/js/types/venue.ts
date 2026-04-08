export interface Venue {
  id: string
  name: string
  description: string
  location: string
  type: VenueType
  capacity: number
  pricePerHour: number
  rating: number
  reviewCount: number
  images: string[]
  amenities: string[]
  available: boolean
}

export type VenueType = 
  | 'conference'
  | 'wedding'
  | 'party'
  | 'corporate'
  | 'outdoor'
  | 'studio'

export interface FilterState {
  location: string
  venueType: VenueType | ''
  date: Date | null
  guests: number
  compareMode: boolean
}

export interface SearchFilters {
  query: string
  filters: FilterState
}

export const venueTypeLabels: Record<VenueType, string> = {
  conference: 'Conferência',
  wedding: 'Casamento',
  party: 'Festa',
  corporate: 'Corporativo',
  outdoor: 'Ao Ar Livre',
  studio: 'Estúdio',
}

export const mockVenues: Venue[] = [
  {
    id: '1',
    name: 'Salão Elegance',
    description: 'Espaço sofisticado para eventos corporativos e sociais',
    location: 'Lisboa',
    type: 'wedding',
    capacity: 200,
    pricePerHour: 150,
    rating: 4.8,
    reviewCount: 124,
    images: ['/venues/elegance.jpg'],
    amenities: ['Wi-Fi', 'Ar Condicionado', 'Estacionamento', 'Catering'],
    available: true,
  },
  {
    id: '2',
    name: 'Centro de Conferências Aurora',
    description: 'Ideal para reuniões de negócios e conferências',
    location: 'Porto',
    type: 'conference',
    capacity: 100,
    pricePerHour: 200,
    rating: 4.9,
    reviewCount: 89,
    images: ['/venues/aurora.jpg'],
    amenities: ['Wi-Fi', 'Projetor', 'Sistema de Som', 'Videoconferência'],
    available: true,
  },
  {
    id: '3',
    name: 'Jardim das Festas',
    description: 'Espaço ao ar livre perfeito para celebrações',
    location: 'Sintra',
    type: 'outdoor',
    capacity: 150,
    pricePerHour: 120,
    rating: 4.7,
    reviewCount: 67,
    images: ['/venues/jardim.jpg'],
    amenities: ['Jardim', 'Tenda', 'Iluminação', 'Catering'],
    available: true,
  },
  {
    id: '4',
    name: 'Estúdio Criativo',
    description: 'Espaço versátil para sessões fotográficas e workshops',
    location: 'Lisboa',
    type: 'studio',
    capacity: 30,
    pricePerHour: 80,
    rating: 4.6,
    reviewCount: 45,
    images: ['/venues/studio.jpg'],
    amenities: ['Iluminação Profissional', 'Fundos', 'Wi-Fi', 'Café'],
    available: true,
  },
  {
    id: '5',
    name: 'Salão Imperial',
    description: 'O local perfeito para festas e celebrações memoráveis',
    location: 'Cascais',
    type: 'party',
    capacity: 250,
    pricePerHour: 180,
    rating: 4.9,
    reviewCount: 156,
    images: ['/venues/imperial.jpg'],
    amenities: ['Pista de Dança', 'Bar', 'DJ', 'Decoração'],
    available: true,
  },
  {
    id: '6',
    name: 'Business Hub',
    description: 'Espaço moderno para eventos corporativos',
    location: 'Lisboa',
    type: 'corporate',
    capacity: 80,
    pricePerHour: 250,
    rating: 4.8,
    reviewCount: 98,
    images: ['/venues/business.jpg'],
    amenities: ['Wi-Fi', 'Sala de Reuniões', 'Café', 'Recepção'],
    available: true,
  },
]
