"use client";

import { MapPin, Phone, Clock3, Navigation } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface LocationCardProps {
  name?: string
  address?: string
  phone?: string
  hours?: string
  amenities?: string[]
  directionsUrl?: string
  className?: string
}

export default function LocationCard({
  name = 'Starbucks Reserve Downtown',
  address = '102 Pike St, Seattle, WA 98101',
  phone = '(206) 555-0142',
  hours = 'Mon–Sun: 6:00 AM – 10:00 PM',
  amenities = ['Wi‑Fi', 'Outdoor Seating', 'Mobile Pickup'],
  directionsUrl = 'https://maps.google.com',
  className = '',
}: Partial<LocationCardProps>) {
  return (
    <Card className={cn('rounded-xl p-5 shadow-md', className)}>
      <h3 className="text-lg font-bold text-[#1E3932]">{name}</h3>
      <div className="mt-3 space-y-2 text-sm text-[#333333]/90">
        <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#00704A]" /> {address}</p>
        <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#00704A]" /> {phone}</p>
        <p className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#00704A]" /> {hours}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {amenities.map((item) => <span key={item} className="rounded-full bg-[#F5F5F5] px-3 py-1 text-xs text-[#1E3932]">{item}</span>)}
      </div>
      <Button asChild className="mt-5 w-full text-white" style={{ backgroundColor: '#00704A' }}>
        <a href={directionsUrl} target="_blank" rel="noreferrer"><Navigation className="mr-2 h-4 w-4" /> Get Directions</a>
      </Button>
    </Card>
  )
}
