import type { Metadata } from "next";
import { featuredSermon, pageHeroEyebrows, sermons } from "@/content/site-content";
import { PageHero } from "@/components/site/page-hero";
import { SermonCard } from "@/components/site/sermon-card";
import { SiteContainer } from "@/components/site/site-container";

export const metadata: Metadata = {
  title: "Sermons",
};

export default function SermonsPage() {
  return (
    <>
      <PageHero
        eyebrow={pageHeroEyebrows.sermons}
        title="Teaching that strengthens faith and centers everyday life on Christ."
        description="Revisit recent messages from BPF Gospel Square and find biblical encouragement for prayer, hope, spiritual growth, and faithful living."
      />

      <SiteContainer className="section-space defer-render">
        <SermonCard sermon={featuredSermon} featured />
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <div className="space-y-5">
          {sermons.map((sermon) => (
            <SermonCard key={sermon.title} sermon={sermon} />
          ))}
        </div>
      </SiteContainer>
    </>
  );
}
