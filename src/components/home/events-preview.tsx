import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeVerse, previewEvents } from "@/content/site-content";
import { EventCard } from "@/components/site/event-card";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteContainer } from "@/components/site/site-container";
import { Button } from "@/components/ui/button";

export function EventsPreview() {
  return (
    <SiteContainer className="section-space defer-render">
      <section className="overflow-hidden rounded-[2rem] bg-[color:var(--color-plum-deep)] px-6 py-8 text-white soft-shadow sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Upcoming events"
            title="Gather, celebrate, and grow together."
            description="Plan ahead for worship nights, family gatherings, baptisms, and city outreach moments."
            className="[&_h2]:text-white [&_p]:text-white/72 [&_[data-slot=badge]]:border-white/12 [&_[data-slot=badge]]:bg-white/10 [&_[data-slot=badge]]:text-[color:var(--color-gold-soft)]"
          />
          <Button asChild variant="glass" size="xl" className="button-sheen">
            <Link href="/events">
              View all events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {previewEvents.map((event) => (
            <EventCard key={event.title} event={event} inverted />
          ))}
        </div>
        <div className="mt-8 rounded-[1.75rem] border border-white/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))] px-6 py-8 text-center">
          <p className="mx-auto max-w-3xl text-3xl leading-snug font-semibold">
            &ldquo;{homeVerse.text}&rdquo;
          </p>
          <p className="mt-3 text-sm uppercase tracking-[0.24em] text-[color:var(--color-gold-soft)]">
            {homeVerse.reference}
          </p>
        </div>
      </section>
    </SiteContainer>
  );
}
