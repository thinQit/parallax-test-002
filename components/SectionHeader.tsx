"use client";

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

export default function SectionHeader({
  eyebrow = '',
  title = 'Section Title',
  subtitle = '',
  ctaLabel = '',
  ctaHref = '#',
  className = '',
}: Partial<SectionHeaderProps>) {
  return (
    <div className={cn('mb-10 border-b border-white/10 pb-6 md:mb-14', className)}>
      {eyebrow ? <p className="mb-3 text-xs uppercase tracking-[0.2em] text-fuchsia-300">{eyebrow}</p> : null}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white md:text-5xl">{title}</h2>
          {subtitle ? <p className="mt-3 max-w-2xl text-zinc-300">{subtitle}</p> : null}
        </div>
        {ctaLabel ? (
          <Button asChild variant="outline" className="w-fit border-white/20 bg-transparent text-zinc-100">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        ) : null}
      </div>
    </div>
  )
}
