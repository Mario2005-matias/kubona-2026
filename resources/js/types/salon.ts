export interface Salon {
  id: string;
  name: string;
  image: string;
  pricePerHour: number;
  capacity: number;
  type: SalonType;
  services: ServiceType[];
  rating: number;
  reviewCount: number;
  description: string;
  location: string;
}

export type SalonType =
  | "casamento"
  | "conferencia"
  | "festa"
  | "corporativo"
  | "ao-ar-livre"
  | "estudio";

export type ServiceType =
  | "wifi"
  | "ar-condicionado"
  | "estacionamento"
  | "projetor"
  | "sistema-de-som"
  | "iluminacao"
  | "jardim"
  | "tenda"
  | "pista-de-danca"
  | "bar"
  | "dj"
  | "cafe"
  | "sala-de-reunioes"
  | "fundos";

export const SALON_TYPE_LABELS: Record<SalonType, string> = {
  casamento: "Casamento",
  conferencia: "Conferência",
  festa: "Festa",
  corporativo: "Corporativo",
  "ao-ar-livre": "Ao Ar Livre",
  estudio: "Estúdio",
};

export const SERVICE_LABELS: Record<ServiceType, string> = {
  wifi: "Wi-Fi",
  "ar-condicionado": "Ar Condicionado",
  estacionamento: "Estacionamento",
  projetor: "Projetor",
  "sistema-de-som": "Sistema de Som",
  iluminacao: "Iluminação",
  jardim: "Jardim",
  tenda: "Tenda",
  "pista-de-danca": "Pista de Dança",
  bar: "Bar",
  dj: "DJ",
  cafe: "Café",
  "sala-de-reunioes": "Sala de Reuniões",
  fundos: "Fundos",
};

export interface SalonFilters {
  search: string;
  types: SalonType[];
  services: ServiceType[];
  priceMin: number;
  priceMax: number;
  capacityMin: number;
  sortBy: "price-asc" | "price-desc" | "capacity" | "rating";
}
