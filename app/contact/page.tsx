"use client";

export const dynamic = 'force-dynamic';

import SectionContainer from "@/components/SectionContainer";
import FadeInUp from "@/components/FadeInUp";
import CTASparkles from "@/components/CTASparkles";
import ContactForm from "@/components/ContactForm";
import FeaturesGrid from "@/components/FeaturesGrid";

export default function ContactPage() {
  return (
    <main>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CTASparkles
              title="Contact Starbucks Coffeehouse"
              subtitle="Questions about a store visit, menu items, or Rewards? Send a message and we’ll point you in the right direction."
              ctaLabel="Find a Store"
              ctaHref="/locations"
              secondaryCtaLabel="Explore Rewards"
              secondaryCtaHref="/rewards"
            />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <ContactForm
              headline="Send us a message"
              subheadline="This form is client-side only. For a working submission, connect to a form service or email."
              contactInfo={[
                { icon: "Mail", label: "General inquiries", value: "hello@starbucks-coffeehouse.example (demo)" },
                { icon: "Phone", label: "Phone", value: "(212) 555-0100 (demo)" },
                { icon: "Clock3", label: "Typical response time", value: "1–2 business days" },
              ]}
            />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <FeaturesGrid
              badge="Visit Us"
              headline="For store-specific hours, check the Locations page."
              subheadline="Amenities and hours vary by location."
              features={[
                {
                  icon: "Clock",
                  title: "Typical café hours",
                  description: "Mon–Fri 5:30 AM–8:00 PM • Sat–Sun 6:00 AM–8:00 PM",
                },
                {
                  icon: "Wifi",
                  title: "Amenities",
                  description: "Wi‑Fi, seating, and Mobile Order & Pay at many locations.",
                },
                {
                  icon: "HelpCircle",
                  title: "Rewards help",
                  description: "For official Rewards support and terms, visit Starbucks.com.",
                },
              ]}
            />
          </FadeInUp>
        </SectionContainer>
      </section>
    </main>
  );
}
