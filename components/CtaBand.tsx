"use client";

import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface CtaBandProps {
  title?: string
  bullets?: string[]
  primaryText?: string
  secondaryText?: string
  className?: string
}

export default function CtaBand({
  title = 'Join Starbucks Rewards and Sip Smarter',
  bullets = ['Earn Stars on every order', 'Redeem for drinks and food', 'Birthday treats and exclusives'],
  primaryText = 'Join Rewards',
  secondaryText = 'Learn More',
  className = '',
}: Partial<CtaBandProps>) {
  return (
    <div className={cn('w-full bg-[#00704A] py-12 text-white', className)}>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <h3 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{title}</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {bullets.map((b) => <span key={b} className="inline-flex items-center gap-1 text-sm"><CheckCircle2 className="h-4 w-4" /> {b}</span>)}
          </div>
        </div>
        <div className="flex gap-3">
          <Button className="bg-white text-[#1E3932] hover:bg-white/90">{primaryText}</Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10">{secondaryText}</Button>
        </div>
      </div>
    </div>
  )
}
