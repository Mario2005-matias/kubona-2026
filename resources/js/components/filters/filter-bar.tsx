'use client'

import { MapPin, Building, Calendar, Users, GitCompare } from 'lucide-react'
import { LocationFilter } from './location-filter'
import { VenueTypeFilter } from './venue-type-filter'
import { DateFilter } from './date-filter'
import { GuestsFilter } from './guests-filter'
import { CompareFilter } from './compare-filter'
import { FilterState, VenueType } from '@/types/venue'

interface FilterBarProps {
  filters: FilterState
  onFilterChange: (key: keyof FilterState, value: FilterState[keyof FilterState]) => void
}

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 lg:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <LocationFilter
          value={filters.location}
          onChange={(value) => onFilterChange('location', value)}
        />
        <VenueTypeFilter
          value={filters.venueType}
          onChange={(value) => onFilterChange('venueType', value)}
        />
        <DateFilter
          value={filters.date}
          onChange={(value) => onFilterChange('date', value)}
        />
        <GuestsFilter
          value={filters.guests}
          onChange={(value) => onFilterChange('guests', value)}
        />
        {/* <CompareFilter
          value={filters.compareMode}
          onChange={(value) => onFilterChange('compareMode', value)}
        /> */}
      </div>
    </div>
  )
}
