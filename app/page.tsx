export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora";
import SectionContainer from "@/components/SectionContainer";
import FadeInUp from "@/components/FadeInUp";
import MenuTabs from "@/components/MenuTabs";
import ReservationCtaCard from "@/components/ReservationCtaCard";
import StorySplit from "@/components/StorySplit";
import GalleryMasonry from "@/components/GalleryMasonry";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import LocationMapEmbed from "@/components/LocationMapEmbed";

export default function HomePage() {
  return (
    <main>
      <div className="bg-background text-foreground overflow-hidden">
        <HeroAurora
          badge="Spring Featured"
          title="Coffee crafted for your everyday—hot, iced, or blended."
          subtitle="Order ahead, earn Stars, and find your nearest Starbucks. Seasonal favorites, classic espresso, and fresh bakery—ready when you are."
          primaryCta={{ label: "Explore the Menu", href: "/menu" }}
          secondaryCta={{ label: "Find a Store", href: "/locations" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577089/site-images/restaurant/10187182.jpg"
        />
      </div>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <MenuTabs />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <ReservationCtaCard />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <StorySplit />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <GalleryMasonry />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <TestimonialsMarquee />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <LocationMapEmbed />
          </FadeInUp>
        </SectionContainer>
      </section>
    </main>
  );
}
