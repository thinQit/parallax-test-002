"use client";

import { Button } from '@/components/ui/button'

interface CTASectionProps {
  title?: string
  subtitle?: string
  primaryCta?: string
  secondaryCta?: string
}

export default function CTASection({
  title = 'Ready to shape your next digital chapter?',
  subtitle = 'Let’s design an experience that feels unmistakably yours.',
  primaryCta = 'Start a Project',
  secondaryCta = 'View Case Studies',
}: Partial<CTASectionProps>) {
  return (
    <section id="contact" className="py-28 md:py-36">
      <div className="rounded-2xl border border-fuchsia-400/40 bg-zinc-900/60 p-8 text-center md:p-14">
        <h3 className="text-3xl font-semibold text-white md:text-5xl">{title}</h3>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-300">{subtitle}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 md:flex-row">
          <Button className="rounded-lg bg-fuchsia-500 text-white hover:bg-fuchsia-400">{primaryCta}</Button>
          <Button variant="outline" className="rounded-lg border-white/20 bg-transparent text-zinc-100">{secondaryCta}</Button>
        </div>
      </div>
    </section>
  )
}
