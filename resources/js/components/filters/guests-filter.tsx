'use client'

import { Users, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

interface GuestsFilterProps {
  value: number
  onChange: (value: number) => void
}

export function GuestsFilter({ value, onChange }: GuestsFilterProps) {
  const increment = () => onChange(Math.min(value + 10, 500))
  const decrement = () => onChange(Math.max(value - 10, 0))

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Users className="h-4 w-4 text-blue-600" />
        Nº de Pessoas
      </label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start text-left font-normal"
          >
            {value > 0 ? `${value} pessoas` : 'Selecionar quantidade'}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56" align="start">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Convidados</span>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={decrement}
                disabled={value === 0}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{value}</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={increment}
                disabled={value === 500}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
