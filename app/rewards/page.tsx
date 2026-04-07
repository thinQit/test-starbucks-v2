export const dynamic = 'force-dynamic';

import SectionContainer from "@/components/SectionContainer";
import FadeInUp from "@/components/FadeInUp";
import CTASparkles from "@/components/CTASparkles";
import RewardsTierCard from "@/components/RewardsTierCard";
import FeaturesGrid from "@/components/FeaturesGrid";
import CtaBand from "@/components/CtaBand";

export default function RewardsPage() {
  return (
    <main>
      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CTASparkles
              title="Starbucks® Rewards—earn Stars, get free treats."
              subtitle="Collect Stars on eligible purchases and redeem for drinks, food, and more. The more you visit, the more you earn."
              ctaLabel="Join Starbucks® Rewards"
              ctaHref="https://www.starbucks.com/rewards"
              secondaryCtaLabel="Explore the Menu"
              secondaryCtaHref="/menu"
            />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <RewardsTierCard />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-background animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <FeaturesGrid
              badge="Member Perks"
              headline="Member perks that feel personal."
              subheadline="Offers, birthday treats, and easy reordering—designed for your routine."
              features={[
                {
                  icon: "Gift",
                  title: "Member-only offers",
                  description: "Get targeted deals based on what you order.",
                },
                {
                  icon: "RefreshCw",
                  title: "Faster reordering",
                  description: "Save favorites and reorder in a few taps.",
                },
                {
                  icon: "Cake",
                  title: "Birthday treat",
                  description: "Celebrate with a reward during your birthday month (terms apply).",
                },
              ]}
            />
          </FadeInUp>
        </SectionContainer>
      </section>

      <section className="py-20 md:py-28 bg-muted animate-fade-in-up">
        <SectionContainer>
          <FadeInUp>
            <CtaBand />
          </FadeInUp>
        </SectionContainer>
      </section>
    </main>
  );
}
