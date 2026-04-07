'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import MenuItemCard from '@/components/MenuItemCard'

interface MenuCategory {
  name: string
  items: { name: string; description: string; price: string; tags: string[] }[]
}

interface MenuTabsProps {
  categories?: MenuCategory[]
  className?: string
}

export default function MenuTabs({
  categories = [
    {
      name: 'Coffee',
      items: [
        { name: 'Caramel Macchiato', description: 'Vanilla syrup, steamed milk, espresso, caramel drizzle.', price: '$6.25', tags: ['Popular'] },
        { name: 'Flat White', description: 'Ristretto shots with velvety microfoam milk.', price: '$5.95', tags: ['Smooth'] },
      ],
    },
    {
      name: 'Tea',
      items: [
        { name: 'Matcha Latte', description: 'Stone-ground matcha blended with steamed milk.', price: '$5.75', tags: ['Green Tea'] },
        { name: 'Chai Tea Latte', description: 'Black tea infused with warm spices and milk.', price: '$5.65', tags: ['Spiced'] },
      ],
    },
    {
      name: 'Bakery',
      items: [
        { name: 'Butter Croissant', description: 'Flaky all-butter pastry baked fresh daily.', price: '$4.25', tags: ['Fresh'] },
        { name: 'Chocolate Muffin', description: 'Rich cocoa muffin with dark chocolate chunks.', price: '$4.75', tags: ['Sweet'] },
      ],
    },
  ],
  className = '',
}: Partial<MenuTabsProps>) {
  const [active, setActive] = useState(categories[0]?.name || 'Coffee')
  const current = categories.find((c) => c.name === active) || categories[0]

  return (
    <div className={cn('space-y-8', className)}>
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setActive(category.name)}
            className={cn(
              'relative rounded-full px-5 py-2 text-sm font-medium transition',
              active === category.name ? 'text-white' : 'text-[#1E3932] hover:bg-[#F5F5F5]'
            )}
            style={{ backgroundColor: active === category.name ? '#00704A' : 'transparent' }}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {current?.items.map((item) => (
          <MenuItemCard
            key={item.name}
            name={item.name}
            description={item.description}
            price={item.price}
            tags={item.tags}
          />
        ))}
      </div>
    </div>
  )
}
