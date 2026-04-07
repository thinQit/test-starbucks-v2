export const dynamic = 'force-dynamic';

import SectionContainer from "@/components/SectionContainer";
import FadeInUp from "@/components/FadeInUp";
import CTASparkles from "@/components/CTASparkles";
import StorySplit from "@/components/StorySplit";
import CtaBand from "@/components/CtaBand";

export default function AboutPage() {
  return (
    <main>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CTASparkles
              title="Coffee with care—from sourcing to your cup."
              subtitle="We focus on quality, consistency, and a welcoming café experience—whether you’re grabbing a quick pickup or staying to work."
              ctaLabel="Explore the Menu"
              ctaHref="/menu"
              secondaryCtaLabel="Find a Store"
              secondaryCtaHref="/locations"
            />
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
            <CtaBand />
          </FadeInUp>
        </SectionContainer>
      </section>
    </main>
  );
}
