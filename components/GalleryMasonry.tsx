'use client'

import Image from 'next/image'
import { useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GalleryMasonryProps {
  images?: string[]
  captions?: string[]
  className?: string
}

export default function GalleryMasonry({
  images = [
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577089/site-images/restaurant/10187182.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577058/site-images/restaurant/12008103.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577044/site-images/restaurant/1121480.jpg',
    'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577080/site-images/restaurant/12331540.jpg',
  ],
  captions = ['Morning Brew Ritual', 'Freshly Baked Pairings', 'Handcrafted Espresso', 'Cozy Evening Lounge'],
  className = '',
}: Partial<GalleryMasonryProps>) {
  const [active, setActive] = useState<number | null>(null)

  return (
    <>
      <div className={cn('columns-1 gap-4 space-y-4 md:columns-2 lg:columns-3', className)}>
        {images.map((src, idx) => (
          <button key={src + idx} onClick={() => setActive(idx)} className="group relative w-full overflow-hidden rounded-xl">
            <Image src={src} alt={captions[idx] || 'Gallery image'} width={900} height={700} unoptimized className="h-auto w-full transition duration-300 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-black/50 px-3 py-2 text-left text-xs text-white">{captions[idx] || 'Starbucks moment'}</span>
          </button>
        ))}
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" onClick={() => setActive(null)}>
          <button className="absolute right-4 top-4 rounded-full bg-white p-2 text-black" onClick={() => setActive(null)} aria-label="Close lightbox">
            <X className="h-4 w-4" />
          </button>
          <Image src={images[active]} alt={captions[active] || 'Expanded image'} width={1400} height={900} unoptimized className="max-h-[85vh] w-auto rounded-lg object-contain" />
        </div>
      )}
    </>
  )
}
