"use client";

import Link from 'next/link'
import { Instagram, Facebook, Twitter } from 'lucide-react'
import { cn } from '@/lib/utils'

// Updated FooterProps for proper layout prop usage
interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}
interface FooterProps {
  brand: string
  description?: string
  columns?: FooterColumn[]
  copyright?: string
  className?: string
}

export default function Footer({
  brand = 'Starbucks Coffeehouse',
  description = "Your daily ritual—crafted coffee, fresh food, and rewards that add up.",
  columns = [
    {
      title: "Explore",
      links: [
        { label: "Menu", href: "/menu" },
        { label: "Locations", href: "/locations" },
        { label: "Rewards", href: "/rewards" },
        { label: "About", href: "/about" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Contact", href: "/contact" },
        { label: "Accessibility", href: "/about#accessibility" },
        { label: "Nutrition & Allergens", href: "https://www.starbucks.com/menu" },
      ],
    },
    {
      title: "Hours",
      links: [
        { label: "Mon–Fri: 5:30 AM–8:00 PM", href: "/locations" },
        { label: "Sat–Sun: 6:00 AM–8:00 PM", href: "/locations" },
      ],
    },
  ],
  copyright = "© 2026 Starbucks Coffeehouse. This is a demo website concept.",
  className = '',
}: Partial<FooterProps>) {
  return (
    <footer className={cn('border-t bg-secondary text-secondary-foreground', className)}>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div>
          <h3 className="text-xl font-bold font-heading">{brand}</h3>
          <p className="mt-3 text-sm text-secondary-foreground/80 font-body">{description}</p>
        </div>

        {columns && columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-secondary-foreground/85">
              {col.links.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-semibold">Connect</h4>
          <div className="mt-3 flex gap-3">
            <a
              href="https://www.instagram.com/starbucks/"
              aria-label="Instagram"
              className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-primary/20 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/Starbucks"
              aria-label="X"
              className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-primary/20 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://www.youtube.com/user/Starbucks"
              aria-label="YouTube"
              className="rounded-full bg-secondary-foreground/10 p-2 hover:bg-primary/20 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" height={16} width={16}>
                <rect width="20" height="20" rx="4" fill="currentColor" className="text-primary" />
                <path d="M8.568 12.96l4.84-2.396a.583.583 0 000-1.06l-4.84-2.397A.583.583 0 008 7.583v4.834a.583.583 0 00.568.543z" fill="#fff"/>
              </svg>
            </a>
          </div>
          <p className="mt-4 text-xs text-secondary-foreground/75">{copyright}</p>
          <div className="mt-1 flex gap-3 text-xs text-secondary-foreground/75">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
