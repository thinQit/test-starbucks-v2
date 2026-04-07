"use client";

import { Gift, Star } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface RewardsTierCardProps {
  tierName?: string
  starsNeeded?: string
  redemptions?: string[]
  className?: string
}

export default function RewardsTierCard({
  tierName = 'Gold Tier',
  starsNeeded = '400+ Stars',
  redemptions = ['Free handcrafted drink', 'Bakery item', 'Priority offers'],
  className = '',
}: Partial<RewardsTierCardProps>) {
  return (
    <Card className={cn('rounded-xl border p-6 shadow-md', className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-[#1E3932]">{tierName}</h3>
        <span className="rounded-full bg-[#00704A] px-3 py-1 text-xs text-white">{starsNeeded}</span>
      </div>
      <ul className="mt-4 space-y-2">
        {redemptions.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-[#333333]">
            {item.includes('Free') ? <Gift className="h-4 w-4 text-[#00704A]" /> : <Star className="h-4 w-4 text-[#00704A]" />}
            {item}
          </li>
        ))}
      </ul>
    </Card>
  )
}
