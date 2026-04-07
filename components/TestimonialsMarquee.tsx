'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Testimonial {
  name: string
  text: string
  rating: number
}

interface TestimonialsMarqueeProps {
  testimonials?: Testimonial[]
  className?: string
}

export default function TestimonialsMarquee({
  testimonials = [
    { name: 'Ariana P.', text: 'Perfect latte texture and the warmest team in town.', rating: 5 },
    { name: 'Jason M.', text: 'Reserve bar experience feels premium every single visit.', rating: 5 },
    { name: 'Lena T.', text: 'Great for working mornings and relaxed evening catchups.', rating: 4 },
  ],
  className = '',
}: Partial<TestimonialsMarqueeProps>) {
  const loop = [...testimonials, ...testimonials]
  return (
    <div className={cn('overflow-hidden max-w-full', className)}>
      <div className="flex animate-[marquee_28s_linear_infinite] gap-4 hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <div key={t.name + i} className="min-w-[240px] sm:min-w-[280px] md:min-w-[360px] rounded-xl border bg-white p-5 shadow-sm">
            <div className="mb-2 flex gap-1">
              {Array.from({ length: t.rating }).map((_, idx) => <Star key={idx} className="h-4 w-4 fill-primary text-primary" />)}
            </div>
            <p className="text-sm text-muted-foreground">“{t.text}”</p>
            <p className="mt-3 text-xs font-semibold text-primary">{t.name}</p>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
