import { memo, useEffect, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { SalonFilters, SalonType, ServiceType } from "@/types/salon";
import { SALON_TYPE_LABELS, SERVICE_LABELS } from "@/types/salon";

const ALL_TYPES: SalonType[] = ["conferencia", "casamento", "festa", "corporativo", "ao-ar-livre", "estudio"];
const ALL_SERVICES: ServiceType[] = ["wifi", "ar-condicionado", "estacionamento", "projetor", "sistema-de-som", "iluminacao", "jardim", "bar", "dj", "cafe", "sala-de-reunioes"];

interface FiltersPanelProps {
  filters: SalonFilters;
  updateFilter: <K extends keyof SalonFilters>(key: K, value: SalonFilters[K]) => void;
  toggleType: (type: SalonType) => void;
  toggleService: (service: ServiceType) => void;
  resetFilters: () => void;
  totalResults: number;
}

export const FiltersPanel = memo(function FiltersPanel({
  filters,
  updateFilter,
  toggleType,
  toggleService,
  resetFilters,
  totalResults,
}: FiltersPanelProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.search);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => updateFilter("search", searchValue), 300);
    return () => clearTimeout(t);
  }, [searchValue, updateFilter]);

  const hasActiveFilters =
    filters.types.length > 0 ||
    filters.services.length > 0 ||
    filters.priceMin > 0 ||
    filters.priceMax < 500 ||
    filters.capacityMin > 0 ||
    filters.search.length > 0;

  const filterContent = (
    <div className="space-y-6">
      {/* Sort */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Ordenar por</Label>
        <Select
          value={filters.sortBy}
          onValueChange={(v) => updateFilter("sortBy", v as SalonFilters["sortBy"])}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">Avaliação</SelectItem>
            <SelectItem value="price-asc">Preço (menor)</SelectItem>
            <SelectItem value="price-desc">Preço (maior)</SelectItem>
            <SelectItem value="capacity">Capacidade</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Type filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">Tipo de Salão</Label>
        <div className="flex flex-wrap gap-2">
          {ALL_TYPES.map((type) => (
            <Badge
              key={type}
              variant={filters.types.includes(type) ? "default" : "outline"}
              className="cursor-pointer select-none transition-colors"
              onClick={() => toggleType(type)}
            >
              {SALON_TYPE_LABELS[type]}
            </Badge>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">
          Preço por hora: AO {filters.priceMin} – AO {filters.priceMax}
        </Label>
        <Slider
          min={0}
          max={1000}
          step={10}
          value={[filters.priceMin, filters.priceMax]}
          onValueChange={([min, max]) => {
            updateFilter("priceMin", min);
            updateFilter("priceMax", max);
          }}
        />
      </div>

      {/* Capacity */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">
          Capacidade mínima: {filters.capacityMin} pessoas
        </Label>
        <Slider
          min={0}
          max={500}
          step={10}
          value={[filters.capacityMin]}
          onValueChange={([val]) => updateFilter("capacityMin", val)}
        />
      </div>

      {/* Services */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground">Serviços</Label>
        <div className="grid grid-cols-2 gap-2">
          {ALL_SERVICES.map((svc) => (
            <label
              key={svc}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:bg-accent"
            >
              <Checkbox
                checked={filters.services.includes(svc)}
                onCheckedChange={() => toggleService(svc)}
              />
              <span className="text-foreground">{SERVICE_LABELS[svc]}</span>
            </label>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={resetFilters}>
          <X className="mr-2 h-4 w-4" /> Limpar filtros
        </Button>
      )}
    </div>
  );

  return (
    <>
      {/* Search bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Pesquisar por nome, localização..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant="outline"
          className="lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Abrir filtros"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Type chips (always visible) */}
      <div className="flex flex-wrap gap-2 mt-3">
        {ALL_TYPES.map((type) => (
          <Badge
            key={type}
            variant={filters.types.includes(type) ? "default" : "secondary"}
            className="cursor-pointer select-none transition-colors"
            onClick={() => toggleType(type)}
          >
            {SALON_TYPE_LABELS[type]}
          </Badge>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {totalResults} resultado{totalResults !== 1 ? "s" : ""} encontrado{totalResults !== 1 ? "s" : ""}
      </p>

      {/* Mobile filters overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative ml-auto h-full w-full max-w-sm overflow-y-auto bg-background p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Filtros</h2>
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            {filterContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar filters */}
      <div className="hidden lg:block">{filterContent}</div>
    </>
  );
});
