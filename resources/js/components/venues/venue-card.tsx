import { Star, MapPin, Users, Heart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Venue, venueTypeLabels } from '@/types/venue'

interface VenueCardProps {
  venue: Venue
  compareMode: boolean
  isSelected: boolean
  onSelect: (id: string) => void
}

// Placeholder images for venues
const venueImages: Record<string, string> = {
  '1': 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop',
  '2': 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop',
  '3': 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop',
  '4': 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
  '5': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
  '6': 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=800&auto=format&fit=crop',
}

export function VenueCard({ venue, compareMode, isSelected, onSelect }: VenueCardProps) {
  return (
    <Card className="group overflow-hidden -py-10 border-0 shadow-md hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={venueImages[venue.id] || venueImages['1']}
          alt={venue.name}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <Badge className="bg-orange-600 hover:bg-blue-600 text-white">
            {venueTypeLabels[venue.type]}
          </Badge>

          {compareMode ? (
            <div className="bg-white rounded-full p-1">
              <Checkbox
                checked={isSelected}
                onCheckedChange={() => onSelect(venue.id)}
                className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
              />
            </div>
          ) : (
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full bg-white/90 hover:bg-white h-8 w-8"
            >
              <Heart className="h-4 w-4 text-foreground" />
            </Button>
          )}
        </div>

        {/* Price badge */}
        <div className="absolute bottom-5 right-3">
          <Badge className="bg-white text-foreground font-semibold px-3 py-1">
            AO{venue.pricePerHour}/hora
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 -mt-10">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg text-foreground line-clamp-1">
            {venue.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-medium text-sm">{venue.rating}</span>
            <span className="text-muted-foreground text-sm">({venue.reviewCount})</span>
          </div>
        </div>

        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {venue.description}
        </p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {venue.location}
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            Até {venue.capacity} pessoas
          </div>
        </div>

        {/* Amenities preview */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {venue.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
            >
              {amenity}
            </span>
          ))}
          {venue.amenities.length > 3 && (
            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
              +{venue.amenities.length - 3}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
