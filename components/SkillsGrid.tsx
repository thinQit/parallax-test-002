"use client";

import ServicesCard from '@/components/ServicesCard'
import SectionHeader from '@/components/SectionHeader'

export default function SkillsGrid() {
  return (
    <section id="services" className="py-28 md:py-36">
      <SectionHeader
        eyebrow="Capabilities"
        title="Services built for ambitious teams."
        subtitle="From strategy to launch, we craft cohesive products and brands with measurable outcomes."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ServicesCard />
        <ServicesCard title="Brand Identity" deliverables={['Naming Support', 'Identity Kit', 'Brand Guidelines']} startingPrice="$5,200" timeline="3-5 weeks" />
        <ServicesCard title="Product Design" deliverables={['Research', 'Wireframes', 'UI Library']} startingPrice="$9,900" timeline="6-8 weeks" />
      </div>
    </section>
  )
}
