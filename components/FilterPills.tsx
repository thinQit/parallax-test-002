'use client'

import { cn } from '@/lib/utils'

interface FilterPillsProps {
  options?: string[]
  active?: string
  onChange?: (value: string) => void
}

export default function FilterPills({
  options = ['All'],
  active = 'All',
  onChange = () => {},
}: Partial<FilterPillsProps>) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={cn(
            'rounded-full border px-4 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400',
            active === option
              ? 'border-fuchsia-400 bg-fuchsia-500/15 text-fuchsia-200'
              : 'border-white/15 bg-zinc-900/50 text-zinc-300 hover:border-white/30'
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
