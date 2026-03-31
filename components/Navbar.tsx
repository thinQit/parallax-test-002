'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logo?: string
  links?: NavItem[]
  ctaLabel?: string
  ctaHref?: string
}

export default function Navbar({
  logo = 'Lumina Studios',
  links = [
    { label: 'Work', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaLabel = 'Start a Project',
  ctaHref = '#contact',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="font-semibold tracking-tight text-white">
          {logo}
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-zinc-300 transition hover:text-fuchsia-300">
              {item.label}
            </Link>
          ))}
          <Button asChild className="rounded-lg bg-fuchsia-500 text-white hover:bg-fuchsia-400">
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center rounded-md border border-white/15 p-2 text-zinc-200 md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      <div className={cn('fixed inset-0 z-[60] md:hidden', open ? 'block' : 'hidden')}>
        <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
        <div className="absolute right-0 top-0 h-full w-72 border-l border-white/10 bg-zinc-950 p-6">
          <div className="mb-8 flex items-center justify-between">
            <span className="font-medium text-white">{logo}</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-md p-2 text-zinc-300">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-5">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block text-zinc-300 hover:text-fuchsia-300"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-4 w-full rounded-lg bg-fuchsia-500 text-white hover:bg-fuchsia-400">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
