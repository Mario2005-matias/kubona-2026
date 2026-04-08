
import { useState } from 'react'
import { Search, Building2, Users, PartyPopper, Briefcase, TreePine, Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { VenueType, venueTypeLabels } from '@/types/venue'

const venueCategories: { type: VenueType; icon: React.ReactNode }[] = [
  { type: 'conference', icon: <Building2 className="h-4 w-4" /> },
  { type: 'wedding', icon: <Users className="h-4 w-4" /> },
  { type: 'party', icon: <PartyPopper className="h-4 w-4" /> },
  { type: 'corporate', icon: <Briefcase className="h-4 w-4" /> },
  { type: 'outdoor', icon: <TreePine className="h-4 w-4" /> },
  { type: 'studio', icon: <Camera className="h-4 w-4" /> },
]

interface HeroProps {
  onSearch: (query: string) => void
  onCategorySelect: (type: VenueType) => void
  selectedCategory: VenueType | ''
}

export function Hero({ onSearch, onCategorySelect, selectedCategory }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat "
        style={{
          backgroundImage: 'url(/img/salao2.jpg)',
        }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-white/30 via-transparent to-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-24">
        {/* Tagline */}
        <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-blue-100/20 text-blue-200 text-sm font-medium mb-6 border border-blue-200 backdrop-blur-sm">
          ENCONTRE O ESPAÇO IDEAL
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-white mb-4 text-balance">
          O salão perfeito para o seu evento
        </h1>

        {/* Subtitle */}
        <p className="text-white text-lg mb-8">
          Pesquise salões para alugar em Portugal
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center bg-white rounded-full shadow-lg p-2">
            <Input
              type="text"
              placeholder="Pesquisar por nome, localização..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground placeholder:text-muted-foreground px-4"
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full bg-blue-500 hover:bg-blue-600 h-12 w-12"
            >
              <Search className="h-5 w-5 text-white" />
            </Button>
          </div>
        </form>

        {/* Category Buttons */}
        <div className="space-y-3">
          <p className="text-white/90 text-sm font-medium">O que procura?</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {venueCategories.map((category) => (
              <Button
                key={category.type}
                variant={selectedCategory === category.type ? 'default' : 'secondary'}
                onClick={() => onCategorySelect(category.type)}
                className={`rounded-full gap-2 ${
                  selectedCategory === category.type
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm'
                }`}
              >
                {category.icon}
                {venueTypeLabels[category.type]}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
