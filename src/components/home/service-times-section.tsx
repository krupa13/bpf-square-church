import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPinned } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteContainer } from "@/components/site/site-container";
import { churchInfo, serviceTimes } from "@/content/site-content";

export function ServiceTimesSection() {
  return (
    <SiteContainer className="section-space defer-render grid gap-8 lg:grid-cols-[1fr_0.95fr]">
      <article className="overflow-hidden rounded-[2rem] border border-[color:var(--color-line)] bg-white soft-shadow">
        <div className="relative min-h-[24rem]">
          <Image
            src="/illustrations/service-night.svg"
            alt="Church worship service"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </article>
      <article className="rounded-[2rem] border border-[color:var(--color-line)] bg-white p-8 soft-shadow">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[rgba(201,146,55,0.12)] px-4 py-2 text-sm font-semibold text-[color:var(--color-gold)]">
          <CalendarDays className="h-4 w-4" />
          Join us this Sunday
        </div>
        <h2 className="text-4xl font-semibold text-[color:var(--color-ink)]">
          Come expectant. Leave encouraged.
        </h2>
        <div className="mt-6 space-y-4">
          {serviceTimes.map((service) => (
            <div
              key={service.name}
              className="flex items-center justify-between rounded-2xl border border-[color:var(--color-line)] bg-[rgba(79,47,116,0.03)] px-5 py-4"
            >
              <span className="font-medium text-[color:var(--color-ink)]">
                {service.name}
              </span>
              <span className="font-semibold text-[color:var(--color-plum)]">
                {service.time}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-[1.5rem] bg-[rgba(79,47,116,0.05)] p-5">
          <p className="font-semibold text-[color:var(--color-ink)]">Location</p>
          <p className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">
            {churchInfo.address}
          </p>
        </div>
        <Button asChild variant="plum" size="xl" className="button-sheen mt-8">
          <Link href="/contact">
            Get Directions
            <MapPinned className="h-4 w-4" />
          </Link>
        </Button>
      </article>
    </SiteContainer>
  );
}
