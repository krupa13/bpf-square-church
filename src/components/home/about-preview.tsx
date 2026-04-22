import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { aboutHighlights } from "@/content/site-content";
import { FeatureCard } from "@/components/site/feature-card";
import { FeatureCarousel } from "@/components/site/feature-carousel";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteContainer } from "@/components/site/site-container";
import { Button } from "@/components/ui/button";

export function AboutPreview() {
  return (
    <SiteContainer className="section-space defer-render grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <SectionHeading
          eyebrow="About our church"
          title="We gather to know Jesus deeply and make His love visible in our city."
          description="BPF Gospel Square is a Christ-centered community where worship feels sincere, teaching is rooted in Scripture, and every person is invited to belong. From Sunday services to weekday prayer circles, we create room for people to heal, grow, and serve with purpose."
        />
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild variant="outlinePlum" size="xl" className="button-sheen">
            <Link href="/about">
              Explore Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="link" className="h-auto px-1 text-base text-[color:var(--color-ink)]">
            <Link href="/sermons">
              Watch Latest Sermons
              <PlayCircle className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
      <FeatureCarousel titles={aboutHighlights.map((item) => item.title)}>
        {aboutHighlights.map((item) => (
          <FeatureCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
            className="min-h-[18rem] sm:min-h-[20rem]"
          />
        ))}
      </FeatureCarousel>
    </SiteContainer>
  );
}
