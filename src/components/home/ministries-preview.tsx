import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { previewMinistries } from "@/content/site-content";
import { MinistryCard } from "@/components/site/ministry-card";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteContainer } from "@/components/site/site-container";
import { Button } from "@/components/ui/button";

export function MinistriesPreview() {
  return (
    <SiteContainer className="section-space defer-render">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Ministry life"
          title="Spaces where every generation can belong and serve."
          description="Find your place through ministries designed for children, youth, families, worship teams, and outreach in the city."
        />
        <Button asChild variant="link" className="h-auto px-1 text-sm text-[color:var(--color-plum)]">
          <Link href="/ministries">
            Explore all ministries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {previewMinistries.map((ministry) => (
          <MinistryCard key={ministry.title} ministry={ministry} />
        ))}
      </div>
    </SiteContainer>
  );
}
