'use client'

interface ClientLogosMarqueeProps {
  logos?: string[]
}

export default function ClientLogosMarquee({
  logos = ['Notion', 'Shopify', 'Figma', 'Airbnb', 'Stripe', 'Linear'],
}: Partial<ClientLogosMarqueeProps>) {
  return (
    <section className="py-20">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900/30 py-6">
        <div className="animate-[marquee_24s_linear_infinite] whitespace-nowrap text-center text-zinc-500">
          {logos.concat(logos).map((logo, i) => (
            <span key={logo + i} className="mx-8 text-sm uppercase tracking-[0.22em]">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
