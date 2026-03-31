'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Testimonial {
  quote: string
  name: string
  role: string
}

interface TestimonialsCarouselProps {
  testimonials?: Testimonial[]
}

export default function TestimonialsCarousel({
  testimonials = [
    { quote: 'Lumina transformed our brand presence with precision and artistry.', name: 'Elena Park', role: 'CMO, Rivet' },
    { quote: 'The team blends strategy and craft better than any studio we have worked with.', name: 'Daniel Moss', role: 'Founder, Axis' },
    { quote: 'Our new site finally reflects the quality of our product.', name: 'Ivy Laurent', role: 'Head of Product, Nova' },
  ],
}: Partial<TestimonialsCarouselProps>) {
  const [index, setIndex] = useState(0)
  const current = testimonials[index] || testimonials[0]

  return (
    <section className="py-28 md:py-36">
      <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-8 md:hidden">
        <p className="text-lg text-zinc-100">“{current.quote}”</p>
        <p className="mt-4 text-sm text-fuchsia-300">{current.name}</p>
        <p className="text-xs text-zinc-400">{current.role}</p>
        <div className="mt-5 flex gap-2">
          <button onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)} className="rounded-md border border-white/20 p-2">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={() => setIndex((index + 1) % testimonials.length)} className="rounded-md border border-white/20 p-2">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="hidden gap-6 md:grid md:grid-cols-3">
        {testimonials.map((t) => (
          <article key={t.name} className="rounded-xl border border-white/10 bg-zinc-900/40 p-6">
            <p className="text-zinc-100">“{t.quote}”</p>
            <p className="mt-4 text-sm text-fuchsia-300">{t.name}</p>
            <p className="text-xs text-zinc-400">{t.role}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
