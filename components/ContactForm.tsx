'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Clock, Contact } from 'lucide-react';

interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

interface ContactFormProps {
  headline: string;
  subheadline?: string;
  contactInfo?: ContactInfo[];
}

export default function ContactForm({
  headline = 'Reserve Your Table',
  subheadline = 'Planning a dinner, celebration, or private event? Send us a message and our team will confirm your reservation promptly.',
  contactInfo = [
    { icon: 'Phone', label: 'Reservations', value: '+1 (212) 555-0188' },
    { icon: 'Mail', label: 'Email', value: 'reservations@restaurant.com' },
    { icon: 'MapPin', label: 'Address', value: '245 Grand Avenue, New York, NY 10013' },
    { icon: 'Clock', label: 'Hours', value: 'Mon–Sun: 5:00 PM – 11:00 PM' },
  ],
}: Partial<ContactFormProps>) {
  const iconMap: Record<string, React.ElementType> = {
    Mail,
    Phone,
    MapPin,
    Clock,
    Contact,
  };

  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="card-hover rounded-xl border bg-background">
            <CardContent className="p-6">
              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Reservation or event inquiry" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Share your preferred date, time, and guest count..." rows={5} />
                </div>
                <Button type="submit" className="w-full transition-all duration-200 hover:scale-105">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
          {contactInfo && contactInfo.length > 0 && (
            <div className="animate-fade-in-up flex flex-col justify-center space-y-8">
              {contactInfo.map(function (info, i) {
                const IconComponent = iconMap[info.icon] || Contact;
                return (
                  <div key={i} className="flex items-start gap-4">
                    <span className="mt-0.5 rounded-md bg-primary/10 p-2 text-primary">
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
