import { HeroCarousel } from "@/components/home/hero-carousel";
import { FeatureCard } from "@/components/site/feature-card";
import { SiteContainer } from "@/components/site/site-container";
import { homePillars } from "@/content/site-content";

export function HomeHeroSection() {
  return (
    <SiteContainer className="pt-8 sm:pt-10">
      <HeroCarousel />
      <div className="relative z-10 -mt-5 grid gap-4 px-1 sm:-mt-8 sm:px-2 md:-mt-10 md:grid-cols-2 xl:grid-cols-4">
        {homePillars.map((pillar) => (
          <FeatureCard
            key={pillar.title}
            icon={pillar.icon}
            title={pillar.title}
            description={pillar.description}
          />
        ))}
      </div>
    </SiteContainer>
  );
}
