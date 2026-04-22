import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventCard } from "@/components/site/event-card";
import { PageHero } from "@/components/site/page-hero";
import { SiteContainer } from "@/components/site/site-container";
import { events, homeVerse, pageHeroEyebrows } from "@/content/site-content";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Events",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow={pageHeroEyebrows.events}
        title="Moments for worship, connection, celebration, and service."
        description="Stay up to date with gatherings designed to strengthen faith, build friendships, and extend care to our city."
      />

      <SiteContainer className="section-space defer-render">
        <div className="grid gap-5 lg:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <div className="rounded-[1.75rem] bg-[color:var(--color-plum-deep)] px-5 py-8 text-center text-white soft-shadow sm:rounded-[2rem] sm:px-8 sm:py-10">
          <p className="mx-auto max-w-3xl text-2xl leading-snug font-semibold sm:text-3xl">
            &ldquo;{homeVerse.text}&rdquo;
          </p>
          <p className="mt-3 text-sm uppercase tracking-[0.24em] text-[color:var(--color-gold-soft)]">
            {homeVerse.reference}
          </p>
          <Button asChild variant="glass" size="xl" className="button-sheen mt-8 w-full sm:w-auto">
            <Link href="/contact">
              Save your spot
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </SiteContainer>
    </>
  );
}
