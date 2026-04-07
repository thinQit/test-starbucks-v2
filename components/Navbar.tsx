'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Coffee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Update prop names to match layout usage
interface NavItem {
  label: string
  href: string
}

interface NavbarProps {
  logo: string
  navItems: NavItem[]
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

export default function Navbar({
  logo = 'Starbucks Coffeehouse',
  navItems = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'Locations', href: '/locations' },
    { label: 'Rewards', href: '/rewards' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaLabel = 'Join Rewards',
  ctaHref = '/rewards',
  className = '',
}: Partial<NavbarProps>) {
  const [open, setOpen] = useState(false)

  return (
    <header className={cn('sticky top-0 z-50 border-b bg-background/95 text-foreground backdrop-blur', className)}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-full bg-primary p-2">
            <Coffee className="h-4 w-4 text-primary-foreground" />
          </div>
          <span
            className="text-lg font-bold tracking-tight font-heading"
          >
            {logo}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="rounded-lg px-6 py-2" variant="default">
            <Link href={ctaHref ?? '#'}>{ctaLabel}</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-primary md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className={cn('border-t md:hidden bg-background transition-all duration-200', open ? 'block' : 'hidden')}>
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
          {navItems.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="mt-2 w-full rounded-lg" variant="default">
            <Link href={ctaHref ?? '#'}>{ctaLabel}</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
