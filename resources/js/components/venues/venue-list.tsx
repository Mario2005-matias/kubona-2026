import { Link } from '@inertiajs/react'
import { Venue } from '@/types/venue'
import { VenueCard } from './venue-card'
import { Empty } from '@/components/ui/empty'
import { Search } from 'lucide-react'

interface VenueListProps {
  venues: Venue[]
  compareMode: boolean
  selectedVenues: string[]
  onVenueSelect: (id: string) => void
}

export function VenueList({
  venues,
  compareMode,
  selectedVenues,
  onVenueSelect,
}: VenueListProps) {
  if (venues.length === 0) {
    return (
      <Empty
        icon={<Search className="h-10 w-10" />}
        title="Nenhum salão encontrado"
        description="Tente ajustar os filtros ou pesquisar por outros termos."
      />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {venues.map((venue) => (
        <Link href={`/saloes/${venue.id}`} key={venue.id}>
            <VenueCard
              venue={venue}
              compareMode={compareMode}
              isSelected={selectedVenues.includes(venue.id)}
              onSelect={onVenueSelect}
            />
        </Link>
      ))}
    </div>
  ) 
}
