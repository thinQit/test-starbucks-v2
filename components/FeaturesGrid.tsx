"use client";

import { Card, CardContent } from '@/components/ui/card';
import { ChefHat, Soup, Utensils, Wine, Sparkles, Salad, Gift, RefreshCw, Clock, Wifi, HelpCircle } from 'lucide-react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesGridProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

export default function FeaturesGrid({
  badge = 'Our Menu',
  headline = 'Signature Dining Experiences',
  subheadline = 'From handcrafted starters to chef-led entrées, each plate is prepared with seasonal ingredients and refined technique.',
  features = [
    { icon: 'Salad', title: 'Seasonal Starters', description: 'Fresh market vegetables, house-made dressings, and elegant small plates to begin your evening.' },
    { icon: 'Soup', title: 'Chef’s Soups', description: 'Slow-simmered broths and rotating daily creations inspired by classic European kitchens.' },
    { icon: 'Utensils', title: 'Signature Entrées', description: 'Premium cuts, fresh seafood, and artisan sides balanced for rich, memorable flavor.' },
    { icon: 'Wine', title: 'Wine Pairings', description: 'Curated reds, whites, and sparkling selections chosen to elevate every course.' },
    { icon: 'ChefHat', title: 'Tasting Menu', description: 'A multi-course journey featuring the chef’s finest seasonal highlights and pairings.' },
    { icon: 'Sparkles', title: 'Dessert Finale', description: 'House pastries and plated desserts crafted to end your meal with warmth and indulgence.' },
  ],
}: Partial<FeaturesGridProps>) {
  const iconMap: Record<string, React.ElementType> = { Gift, RefreshCw, Clock, Wifi, HelpCircle, 
    ChefHat,
    Soup,
    Utensils,
    Wine,
    Sparkles,
    Salad,
  };

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const IconComponent = iconMap[feature.icon] || Utensils;
            return (
              <Card key={index} className="card-hover rounded-xl border-0 bg-background shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
