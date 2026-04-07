export interface NavItem {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  tags?: string[];
}

export interface MenuTab {
  label: string;
  items: MenuItem[];
}

export interface Testimonial {
  name: string;
  title?: string;
  quote: string;
  rating: number;
}

export interface LocationHours {
  monFri: string;
  sat: string;
  sun: string;
}

export interface LocationItem {
  name: string;
  address: string;
  phone?: string;
  hours?: LocationHours;
  amenities?: string[];
}

export interface SectionBase {
  id: string;
  type: string;
  headline: string;
  subheadline?: string;
  primaryCta?: CTA;
  secondaryCta?: CTA;
}
