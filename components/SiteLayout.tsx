"use client";

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SiteLayoutProps {
  children?: ReactNode
  className?: string
}

export default function SiteLayout({ children = null, className = '' }: Partial<SiteLayoutProps>) {
  return (
    <div className={cn('min-h-screen bg-zinc-950 text-zinc-100 selection:bg-fuchsia-500/30', className)}>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(217,70,239,0.16),transparent_35%),radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.12),transparent_30%),radial-gradient(circle_at_40%_80%,rgba(217,70,239,0.1),transparent_35%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="relative mx-auto w-full max-w-7xl px-4 md:px-8">{children}</div>
    </div>
  )
}
