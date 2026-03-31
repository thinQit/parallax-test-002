'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { AnimatedContent } from '@/components/ui/effects/animated-content'

interface ReactBitsHeroLampProps {
  title?: string
  subtitle?: string
  imageSrc?: string
}

export default function ReactBitsHeroLamp({
  title = 'Design that moves people.',
  subtitle = 'Lumina Studios builds bold digital stories with cinematic parallax and refined motion.',
  imageSrc = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577732/site-images/hero-backgrounds/12778855.jpg',
}: Partial<ReactBitsHeroLampProps>) {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-500/10 via-transparent to-transparent" />
      <AnimatedContent className="relative grid items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.18em] text-fuchsia-300">Lumina Studios</p>
          <h1 className="text-5xl font-semibold leading-tight text-white md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-xl text-zinc-300">{subtitle}</p>
          <div className="mt-8 flex gap-3">
            <Button className="rounded-lg bg-fuchsia-500 text-white hover:bg-fuchsia-400">View Projects</Button>
            <Button variant="outline" className="rounded-lg border-white/20 bg-transparent text-zinc-100">Book a Call</Button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 -z-10 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <Image
            src={imageSrc}
            alt="Hero background"
            width={1200}
            height={800}
            unoptimized
            className="rounded-2xl border border-white/10 object-cover shadow-2xl"
          />
        </div>
      </AnimatedContent>
    </section>
  )
}
