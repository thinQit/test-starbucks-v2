"use client";

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionContainerProps {
  children?: ReactNode
  className?: string
  id?: string
  muted?: boolean
}

export default function SectionContainer({
  children = null,
  className = '',
  id = '',
  muted = false,
}: Partial<SectionContainerProps>) {
  return (
    <div id={id} className={cn('mx-auto w-full max-w-7xl px-4 md:px-8', className)}>
      {children}
    </div>
  )
}
