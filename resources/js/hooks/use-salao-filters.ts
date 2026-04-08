import { useState, useMemo, useCallback } from "react";
import type { Salon, SalonFilters, SalonType, ServiceType } from "@/types/salon";

const DEFAULT_FILTERS: SalonFilters = {
  search: "",
  types: [],
  services: [],
  priceMin: 0,
  priceMax: 500,
  capacityMin: 0,
  sortBy: "rating",
};

const ITEMS_PER_PAGE = 9;

export function useSalonFilters(salons: Salon[]) {
  const [filters, setFilters] = useState<SalonFilters>(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const updateFilter = useCallback(
    <K extends keyof SalonFilters>(key: K, value: SalonFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
      setCurrentPage(1);
    },
    [],
  );

  const toggleType = useCallback((type: SalonType) => {
    setFilters((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
    setCurrentPage(1);
  }, []);

  const toggleService = useCallback((service: ServiceType) => {
    setFilters((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    setCurrentPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  }, []);

  const filtered = useMemo(() => {
    let result = salons.filter((s) => {
      if (filters.search && !s.name.toLowerCase().includes(filters.search.toLowerCase()) && !s.location.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.types.length > 0 && !filters.types.includes(s.type)) return false;
      if (filters.services.length > 0 && !filters.services.every((svc) => s.services.includes(svc))) return false;
      if (s.pricePerHour < filters.priceMin || s.pricePerHour > filters.priceMax) return false;
      if (s.capacity < filters.capacityMin) return false;
      return true;
    });

    result.sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc": return a.pricePerHour - b.pricePerHour;
        case "price-desc": return b.pricePerHour - a.pricePerHour;
        case "capacity": return b.capacity - a.capacity;
        case "rating": return b.rating - a.rating;
        default: return 0;
      }
    });

    return result;
  }, [salons, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = useMemo(
    () => filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
    [filtered, currentPage],
  );

  return {
    filters,
    updateFilter,
    toggleType,
    toggleService,
    resetFilters,
    filtered,
    paginated,
    currentPage,
    setCurrentPage,
    totalPages,
    totalResults: filtered.length,
  };
}
