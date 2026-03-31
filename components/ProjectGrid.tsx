'use client'

import { useMemo, useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import FilterPills from '@/components/FilterPills'

interface ProjectItem {
  title: string
  category: string
  imageSrc: string
  services: string[]
  metrics: string
}

interface ProjectGridProps {
  projects?: ProjectItem[]
}

export default function ProjectGrid({
  projects = [
    { title: 'Aether Labs', category: 'Web', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576885/site-images/corporate/1181651.jpg', services: ['UX Strategy', 'Design System'], metrics: '35% longer session time' },
    { title: 'Riviera Homes', category: 'Brand', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576885/site-images/corporate/15465916.jpg', services: ['Identity', 'Collateral'], metrics: '2x lead quality' },
    { title: 'Pulse AI', category: 'Product', imageSrc: 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576897/site-images/corporate/10041267.jpg', services: ['UI/UX', 'Frontend'], metrics: '+51 NPS points' },
  ],
}: Partial<ProjectGridProps>) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))]
  const [active, setActive] = useState('All')

  const filtered = useMemo(() => {
    if (active === 'All') return projects
    return projects.filter((p) => p.category === active)
  }, [active, projects])

  return (
    <section id="projects" className="py-28 md:py-36">
      <FilterPills options={categories} active={active} onChange={setActive} />
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
