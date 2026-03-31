"use client";

import { cn } from '@/lib/utils'

interface DividerProps {
  className?: string
  accent?: boolean
}

export default function Divider({ className = '', accent = false }: Partial<DividerProps>) {
  return (
    <div
      className={cn(
        'h-px w-full border-0 bg-white/10',
        accent ? 'bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent' : '',
        className
      )}
    />
  )
}
