"use client";
import { SparklesCore } from "@/components/ui/backgrounds/sparkles";
import { Button } from "@/components/ui/button";

interface CTASparklesProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  sparkleColor?: string;
}

export default function CTASparkles({
  headline = "Reserve Your Evening of Culinary Elegance",
  description = "Book your table now and enjoy a curated dining experience crafted by our chef and service team.",
  ctaLabel = "Book a Table",
  ctaHref = "#contact",
  secondaryCtaLabel = "Call Reservations",
  secondaryCtaHref = "tel:+12125550188",
  sparkleColor = "#1E3932",
}: Partial<CTASparklesProps>) {
  return (
    <section className="relative flex min-h-[22rem] md:min-h-[28rem] lg:min-h-[32rem] w-full flex-col items-center justify-center overflow-hidden rounded-md bg-background">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <SparklesCore
          id="cta-sparkles"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={80}
          particleColor={sparkleColor}
        />
      </div>
      <div className="animate-fade-in-up relative z-10 px-4 text-center">
        <h2 className="text-center text-3xl font-bold text-foreground md:text-5xl lg:text-6xl">{headline}</h2>
        {description && <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground md:text-lg">{description}</p>}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="bg-primary px-8 py-6 text-lg text-primary-foreground transition-all duration-200 hover:scale-105" asChild>
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button
              variant="outline"
              size="lg"
              className="border-primary px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105"
              asChild
            >
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
