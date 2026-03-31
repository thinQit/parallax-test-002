"use client";

import { Clock3, Sparkles } from 'lucide-react'

interface ServicesCardProps {
  title?: string
  deliverables?: string[]
  startingPrice?: string
  timeline?: string
}

export default function ServicesCard({
  title = 'Website Experience',
  deliverables = ['UX Audit', 'Visual Design', 'Development'],
  startingPrice = '$8,500',
  timeline = '4-6 weeks',
}: Partial<ServicesCardProps>) {
  return (
    <article className="rounded-xl border border-white/10 bg-zinc-900/40 p-6 transition hover:border-fuchsia-400/60 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <Sparkles className="h-5 w-5 text-fuchsia-300" />
      </div>
      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
        {deliverables.map((d) => <li key={d}>• {d}</li>)}
      </ul>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <span className="text-fuchsia-300">{startingPrice}</span>
        <span className="flex items-center gap-1 text-zinc-400"><Clock3 className="h-4 w-4" />{timeline}</span>
      </div>
    </article>
  )
}
