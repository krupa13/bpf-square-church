import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredSermon, previewSermons } from "@/content/site-content";
import { SermonCard } from "@/components/site/sermon-card";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteContainer } from "@/components/site/site-container";
import { Button } from "@/components/ui/button";

export function SermonsPreview() {
  return (
    <SiteContainer className="section-space defer-render grid gap-8 lg:grid-cols-[1fr_0.95fr]">
      <div>
        <SectionHeading
          eyebrow="Latest sermons"
          title="Messages that encourage faith and anchor everyday life in Scripture."
          description="Explore recent teaching from BPF Gospel Square and revisit messages centered on Jesus, prayer, hope, and spiritual growth."
        />
        <div className="mt-8">
          <SermonCard sermon={featuredSermon} featured />
        </div>
      </div>
      <div className="space-y-4 pt-2">
        {previewSermons.map((sermon) => (
          <SermonCard key={sermon.title} sermon={sermon} />
        ))}
        <Button asChild variant="outlinePlum" size="xl" className="button-sheen mt-4">
          <Link href="/sermons">
            View sermon archive
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </SiteContainer>
  );
}
