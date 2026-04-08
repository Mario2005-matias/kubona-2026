import { Head } from '@inertiajs/react';
import { useState, useMemo } from 'react'
import { Header } from '@/components/layout/header'
import { Hero } from '@/components/sections/hero'
import { FilterBar } from '@/components/filters/filter-bar'
import { VenueList } from '@/components/venues/venue-list'
import { Footer } from '@/components/layout/footer'
import { FilterState, VenueType, mockVenues } from '@/types/venue'
import { Button } from '@/components/ui/button'
import { ArrowRight, X } from 'lucide-react'
import { Link } from '@inertiajs/react'

export default function Welcome() {

    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<VenueType | ''>('')
    const [selectedVenues, setSelectedVenues] = useState<string[]>([])
    const [filters, setFilters] = useState<FilterState>({
        location: '',
        venueType: '',
        date: null,
        guests: 0,
        compareMode: false,
    })

    const handleFilterChange = (
        key: keyof FilterState,
        value: FilterState[keyof FilterState]
    ) => {
        setFilters((prev) => ({ ...prev, [key]: value }))

        // Reset selected venues when compare mode is turned off
        if (key === 'compareMode' && !value) {
            setSelectedVenues([])
        }
    }

    const handleCategorySelect = (type: VenueType) => {
        setSelectedCategory(type === selectedCategory ? '' : type)
        setFilters((prev) => ({
            ...prev,
            venueType: type === selectedCategory ? '' : type,
        }))
    }

    const handleVenueSelect = (id: string) => {
        setSelectedVenues((prev) =>
            prev.includes(id)
                ? prev.filter((v) => v !== id)
                : prev.length < 3
                    ? [...prev, id]
                    : prev
        )
    }

    const clearFilters = () => {
        setFilters({
            location: '',
            venueType: '',
            date: null,
            guests: 0,
            compareMode: false,
        })
        setSelectedCategory('')
        setSearchQuery('')
        setSelectedVenues([])
    }

    const filteredVenues = useMemo(() => {
        return mockVenues.filter((venue) => {
            // Search query filter
            if (searchQuery) {
                const query = searchQuery.toLowerCase()
                const matchesSearch =
                    venue.name.toLowerCase().includes(query) ||
                    venue.location.toLowerCase().includes(query) ||
                    venue.description.toLowerCase().includes(query)
                if (!matchesSearch) return false
            }

            // Location filter
            if (filters.location && filters.location !== 'all') {
                if (venue.location !== filters.location) return false
            }

            // Venue type filter
            // treat the computed value as a string so we can compare with 'all'
            const activeType: string = filters.venueType || selectedCategory
            if (activeType && activeType !== 'all') {
                if (venue.type !== activeType) return false
            }

            // Guests filter
            if (filters.guests > 0) {
                if (venue.capacity < filters.guests) return false
            }

            return true
        })
    }, [searchQuery, filters, selectedCategory])

    const hasActiveFilters =
        searchQuery ||
        filters.location ||
        filters.venueType ||
        selectedCategory ||
        filters.date ||
        filters.guests > 0

    return (
        <>
            <Head title="Página inicial">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="min-h-screen">
                <Header />
                <main>
                    {/* Hero Section */}
                    <Hero
                        onSearch={setSearchQuery}
                        onCategorySelect={handleCategorySelect}
                        selectedCategory={selectedCategory}
                    />

                    {/* Results Section */}
                    <section className="py-12 px-4 sm:px-6 lg:px-8 ">
                        <div className="mx-auto max-w-7xl">
                            {/* Filter Bar */}
                            <div className="mb-8 -mt-20 relative z-20">
                                <FilterBar filters={filters} onFilterChange={handleFilterChange} />
                            </div>

                            {/* Results Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                                <div>
                                    <h2 className="text-2xl font-semibold text-foreground">
                                        Salões Disponíveis
                                    </h2>
                                    <p className="text-muted-foreground">
                                        {filteredVenues.length} {filteredVenues.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
                                    </p>
                                </div>

                                {hasActiveFilters && (
                                    <Button variant="ghost" onClick={clearFilters} className="text-blue-600 hover:text-blue-700">
                                        <X className="h-4 w-4 mr-2" />
                                        Limpar filtros
                                    </Button>
                                )}
                            </div>

                            {/* Compare Mode Banner */}
                            {filters.compareMode && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                    <div>
                                        <p className="font-medium text-blue-800">Modo de Comparação Ativo</p>
                                        <p className="text-sm text-blue-700">
                                            Selecione até 3 salões para comparar ({selectedVenues.length}/3 selecionados)
                                        </p>
                                    </div>
                                    {selectedVenues.length >= 2 && (
                                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                            Comparar Selecionados
                                        </Button>
                                    )}
                                </div>
                            )}

                            {/* Venue List */}
                            <VenueList
                                venues={filteredVenues}
                                compareMode={filters.compareMode}
                                selectedVenues={selectedVenues}
                                onVenueSelect={handleVenueSelect}
                            />

                            <div className='container flex items-center justify-center my-10'>
                                <Link href="/saloes">
                                    <Button variant='outline' size='default'>
                                        Ver mais resultados
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}
