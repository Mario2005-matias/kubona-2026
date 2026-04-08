import { GitCompare } from 'lucide-react'
import { Switch } from '@/components/ui/switch'

interface CompareFilterProps {
  value: boolean
  onChange: (value: boolean) => void
}

export function CompareFilter({ value, onChange }: CompareFilterProps) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <GitCompare className="h-4 w-4 text-blue-600" />
        Comparar Espaços
      </label>
      <div className="flex items-center h-9 px-3 border rounded-md bg-background">
        <Switch
          checked={value}
          onCheckedChange={onChange}
          className="data-[state=checked]:bg-blue-600"
        />
        <span className="ml-3 text-sm text-muted-foreground">
          {value ? 'Ativo' : 'Inativo'}
        </span>
      </div>
    </div>
  )
}
