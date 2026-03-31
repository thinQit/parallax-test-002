"use client";

import Image from 'next/image'

interface TeamCardProps {
  name?: string
  role?: string
  specialties?: string[]
  bio?: string
  photo?: string
}

export default function TeamCard({
  name = 'Maya Chen',
  role = 'Creative Director',
  specialties = ['Brand Systems', 'Art Direction'],
  bio = 'Leads concept and visual storytelling for high-growth brands.',
  photo = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg',
}: Partial<TeamCardProps>) {
  return (
    <article className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 transition hover:-translate-y-1 hover:shadow-xl">
      <Image src={photo} alt={name} width={1200} height={800} unoptimized className="h-64 w-full rounded-lg object-cover" />
      <h3 className="mt-4 text-xl font-semibold text-white">{name}</h3>
      <p className="text-sm text-fuchsia-300">{role}</p>
      <p className="mt-3 text-sm text-zinc-300">{bio}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {specialties.map((s) => (
          <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-300">
            {s}
          </span>
        ))}
      </div>
    </article>
  )
}
