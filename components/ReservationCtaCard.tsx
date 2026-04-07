"use client";

import { CalendarClock, Users, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ReservationCtaCardProps {
  title?: string
  description?: string
  className?: string
}

export default function ReservationCtaCard({
  title = 'Reserve Your Table',
  description = 'Plan your coffee date, business meetup, or evening unwind with handcrafted beverages and elevated bites.',
  className = '',
}: Partial<ReservationCtaCardProps>) {
  return (
    <Card className={cn('rounded-xl border-0 bg-[#1E3932] p-8 text-white shadow-lg md:p-10', className)}>
      <h3 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{title}</h3>
      <p className="mt-3 max-w-2xl text-white/85" style={{ fontFamily: 'Lato, sans-serif' }}>{description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><Users className="h-4 w-4" /> 2–10 Guests</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><Clock className="h-4 w-4" /> 60–90 min slots</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><CalendarClock className="h-4 w-4" /> Same-day available</span>
      </div>
      <Button className="mt-7 rounded-lg px-6 py-3 text-white" style={{ backgroundColor: '#00704A' }}>
        Book a Reservation
      </Button>
    </Card>
  )
}
