import { useState, useEffect } from "react";
import { SalonCard } from "@/components/saloes/SalaoCard";
import { FiltersPanel } from "@/components/saloes/FiltersPanel";
import { SalonPagination } from "@/components/saloes/SalaoPaginacao";
import { useSalonFilters } from "@/hooks/use-salao-filters";
import { SALONS_DATA } from "@/data/salao";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@inertiajs/react";

export function SalonList() {
  const {
    filters,
    updateFilter,
    toggleType,
    toggleService,
    resetFilters,
    paginated,
    currentPage,
    setCurrentPage,
    totalPages,
    totalResults,
  } = useSalonFilters(SALONS_DATA);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="mx-auto container px-4 py-8 md:px-6 mt-10">
      {/* Header */}
      {/* <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Salões Disponíveis
        </h1>
        <p className="mt-1 text-muted-foreground">
          Encontre o espaço perfeito para o seu evento
        </p>
      </header> */}

      {/* Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr] mt-6">

        {/* Sidebar Sticky */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 h-fit max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
            <FiltersPanel
              filters={filters}
              updateFilter={updateFilter}
              toggleType={toggleType}
              toggleService={toggleService}
              resetFilters={resetFilters}
              totalResults={totalResults}
            />
          </div>
        </aside>

        {/* Mobile Filters (opcional simples) */}
        <div className="lg:hidden">
          <FiltersPanel
            filters={filters}
            updateFilter={updateFilter}
            toggleType={toggleType}
            toggleService={toggleService}
            resetFilters={resetFilters}
            totalResults={totalResults}
          />
        </div>

        {/* Results */}
        <section>
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-4/3 w-full rounded-2xl" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-lg font-medium text-foreground">
                Nenhum salão encontrado
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Tente ajustar os filtros para ver mais resultados.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((salon) => (
                  <Link href={`/saloes/${salon.id}`} key={salon.id}>
                      <SalonCard key={salon.id} salon={salon} />
                  </Link>
                ))}
              </div>

              <SalonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
