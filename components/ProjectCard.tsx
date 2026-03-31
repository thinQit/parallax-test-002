'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

interface ProjectCardProps {
  title?: string
  category?: string
  imageSrc?: string
  services?: string[]
  metrics?: string
}

export default function ProjectCard({
  title = 'Nova Rebrand',
  category = 'Brand & Web',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576907/site-images/corporate/1251842.jpg',
  services = ['Brand Strategy', 'UI Design', 'Webflow Build'],
  metrics = '+42% conversion uplift',
}: Partial<ProjectCardProps>) {
  return (
    <article className="group overflow-hidden rounded-xl border border-white/10 bg-zinc-900/40 transition hover:border-fuchsia-400/70 focus-within:border-fuchsia-400">
      <div className="relative overflow-hidden">
        <Image src={imageSrc} alt={title} width={1200} height={800} unoptimized className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute bottom-0 p-5">
          <p className="text-xs uppercase tracking-[0.15em] text-fuchsia-300">{category}</p>
          <h3 className="mt-1 text-xl font-semibold text-white">{title}</h3>
        </div>
      </div>
      <div className="flex items-start justify-between p-5">
        <ul className="space-y-1 text-sm text-zinc-300">
          {services.map((s) => <li key={s}>• {s}</li>)}
          <li className="pt-2 text-fuchsia-300">{metrics}</li>
        </ul>
        <button className="rounded-full border border-white/20 p-2 text-zinc-100 transition hover:border-fuchsia-300 hover:text-fuchsia-300">
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  )
}
