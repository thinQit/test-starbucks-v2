export const dynamic = 'force-dynamic';

import SectionContainer from "@/components/SectionContainer";
import FadeInUp from "@/components/FadeInUp";
import CTASparkles from "@/components/CTASparkles";
import LocationMapEmbed from "@/components/LocationMapEmbed";
import LocationCard from "@/components/LocationCard";
import CtaBand from "@/components/CtaBand";

export default function LocationsPage() {
  return (
    <main>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CTASparkles
              title="Stores near you—hours, amenities, and directions."
              subtitle="Find the right spot for a quick pickup, a work session, or a relaxed coffee break."
              ctaLabel="Get Directions"
              ctaHref="https://www.google.com/maps/search/?api=1&query=Starbucks"
              secondaryCtaLabel="Explore the Menu"
              secondaryCtaHref="/menu"
            />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <LocationMapEmbed />
          </FadeInUp>
          <FadeInUp>
            <LocationCard />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CtaBand />
          </FadeInUp>
        </SectionContainer>
      </section>
    </main>
  );
}
