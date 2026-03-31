'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

interface GalleryLightboxProps {
  images?: string[]
}

export default function GalleryLightbox({
  images = [
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576897/site-images/corporate/10041273.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576902/site-images/corporate/1181617.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576881/site-images/corporate/11901335.jpg',
  ],
}: Partial<GalleryLightboxProps>) {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section className="py-20">
      <div className="grid gap-4 md:grid-cols-3">
        {images.map((src) => (
          <button key={src} onClick={() => setActive(src)} className="overflow-hidden rounded-lg border border-white/10">
            <Image src={src} alt="Gallery item" width={1200} height={800} unoptimized className="h-56 w-full object-cover transition hover:scale-105" />
          </button>
        ))}
      </div>
      {active ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4">
          <button onClick={() => setActive(null)} className="absolute right-4 top-4 rounded-md border border-white/20 p-2 text-white">
            <X className="h-5 w-5" />
          </button>
          <Image src={active} alt="Expanded gallery image" width={1400} height={900} unoptimized className="max-h-[85vh] w-auto rounded-xl object-contain" />
        </div>
      ) : null}
    </section>
  )
}
