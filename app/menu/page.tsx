export const dynamic = 'force-dynamic';

import SectionContainer from "@/components/SectionContainer";
import FadeInUp from "@/components/FadeInUp";
import CTASparkles from "@/components/CTASparkles";
import MenuItemCard from "@/components/MenuItemCard";
import CtaBand from "@/components/CtaBand";

export default function MenuPage() {
  return (
    <main>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CTASparkles
              title="Your favorites, plus something new."
              subtitle="Browse drinks and food by category. Prices shown are typical and may vary by location."
              ctaLabel="Find a Store"
              ctaHref="/locations"
              secondaryCtaLabel="Join Rewards"
              secondaryCtaHref="/rewards"
            />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <MenuItemCard />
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
