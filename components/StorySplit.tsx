"use client";

import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StorySplitProps {
  title?: string
  description?: string
  chefName?: string
  baristaName?: string
  chefPhoto?: string
  baristaPhoto?: string
  points?: string[]
  className?: string
}

export default function StorySplit({
  title = 'Crafted by Passionate Hands',
  description = 'From bean sourcing to final pour, our chefs and baristas treat every cup and plate like a signature creation.',
  chefName = 'Chef Elena Marquez',
  baristaName = 'Head Barista Noah Kim',
  chefPhoto = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577358/site-images/team-people/1181401.jpg',
  baristaPhoto = 'https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577321/site-images/team-people/1181622.jpg',
  points = ['Ethically sourced beans', 'Small-batch roasting', 'Seasonal food pairings', 'Latte art mastery'],
  className = '',
}: Partial<StorySplitProps>) {
  return (
    <div className={cn('grid grid-cols-1 gap-8 lg:grid-cols-2', className)}>
      <div>
        <h2 className="text-4xl font-bold text-[#1E3932]" style={{ fontFamily: 'Playfair Display, serif' }}>{title}</h2>
        <p className="mt-4 text-[#333333]/85" style={{ fontFamily: 'Lato, sans-serif' }}>{description}</p>
        <ul className="mt-6 space-y-3">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2 text-sm text-[#333333]">
              <CheckCircle2 className="h-4 w-4 text-[#00704A]" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Card className="overflow-hidden rounded-xl">
          <Image src={chefPhoto} alt={chefName} width={640} height={800} unoptimized className="h-64 w-full object-cover" />
          <div className="p-4"><p className="font-semibold text-[#1E3932]">{chefName}</p></div>
        </Card>
        <Card className="overflow-hidden rounded-xl">
          <Image src={baristaPhoto} alt={baristaName} width={640} height={800} unoptimized className="h-64 w-full object-cover" />
          <div className="p-4"><p className="font-semibold text-[#1E3932]">{baristaName}</p></div>
        </Card>
      </div>
    </div>
  )
}
