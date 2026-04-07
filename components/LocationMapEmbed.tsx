"use client";

import { cn } from '@/lib/utils'
import LocationCard from '@/components/LocationCard'

interface LocationMapEmbedProps {
  mapEmbedUrl?: string
  className?: string
}

export default function LocationMapEmbed({
  mapEmbedUrl = 'https://www.google.com/maps?q=Seattle%20WA&output=embed',
  className = '',
}: Partial<LocationMapEmbedProps>) {
  return (
    <div className={cn('grid grid-cols-1 gap-8 lg:grid-cols-3', className)}>
      <div className="overflow-hidden rounded-xl border lg:col-span-2">
        <iframe
          title="Starbucks store locations map"
          src={mapEmbedUrl}
          className="h-72 sm:h-80 md:h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="space-y-4">
        <LocationCard />
        <LocationCard name="Starbucks Capitol Hill" address="400 E Pine St, Seattle, WA 98122" phone="(206) 555-0196" />
      </div>
    </div>
  )
}
