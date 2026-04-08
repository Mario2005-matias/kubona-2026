import { Building } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { VenueType, venueTypeLabels } from '@/types/venue'

interface VenueTypeFilterProps {
  value: VenueType | ''
  onChange: (value: VenueType | '') => void
}

export function VenueTypeFilter({ value, onChange }: VenueTypeFilterProps) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Building className="h-4 w-4 text-blue-600" />
        Tipo de Salão
      </label>
      <Select value={value} onValueChange={(val) => onChange(val as VenueType | '')}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Selecionar tipo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os tipos</SelectItem>
          {(Object.keys(venueTypeLabels) as VenueType[]).map((type) => (
            <SelectItem key={type} value={type}>
              {venueTypeLabels[type]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
