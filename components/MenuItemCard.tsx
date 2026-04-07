'use client'

import { Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface MenuItemCardProps {
  name?: string
  description?: string
  price?: string
  tags?: string[]
  className?: string
}

export default function MenuItemCard({
  name = 'Caffè Latte',
  description = 'Rich espresso balanced with steamed milk and a light layer of foam.',
  price = '$5.75',
  tags = ['Signature', 'Hot'],
  className = '',
}: Partial<MenuItemCardProps>) {
  return (
    <Card className={cn('rounded-xl border bg-white p-5 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg', className)}>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold" style={{ color: '#1E3932', fontFamily: 'Playfair Display, serif' }}>{name}</h3>
        <span className="text-sm font-bold" style={{ color: '#00704A' }}>{price}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[#333333]/85" style={{ fontFamily: 'Lato, sans-serif' }}>
        {description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs text-[#1E3932]">
            <Sparkles className="h-3 w-3" />
            {tag}
          </span>
        ))}
      </div>
    </Card>
  )
}
