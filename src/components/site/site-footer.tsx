import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { SiteLogo } from "@/components/site/site-logo";
import {
  churchInfo,
  serviceTimes,
} from "@/content/site-content";
import { SiteContainer } from "@/components/site/site-container";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-[color:var(--color-plum)] py-12 text-white">
      <SiteContainer>
        <div className="grid gap-8 rounded-[1.75rem] border border-white/10 bg-white/6 px-5 py-7 soft-shadow sm:rounded-[2rem] sm:px-8 sm:py-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <SiteLogo className="bg-white" />
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/65">
                  Hyderabad
                </p>
                <p className="text-xl font-semibold sm:text-2xl">{churchInfo.name}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-8 text-white/78">
              {churchInfo.tagline} We gather for worship, discipleship, prayer,
              and joyful service throughout the week.
            </p>
          </div>

          <div className="space-y-4 text-sm text-white/80">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Visit & Contact</h3>
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[color:var(--color-gold-soft)]" />
              {churchInfo.address}
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[color:var(--color-gold-soft)]" />
              {churchInfo.phone}
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[color:var(--color-gold-soft)]" />
              {churchInfo.email}
            </p>
            <p className="flex items-center gap-3">
              <CalendarDays className="h-4 w-4 text-[color:var(--color-gold-soft)]" />
              <span className="leading-6 sm:leading-normal">
                {serviceTimes.map((service) => service.time).join(" | ")}
              </span>
            </p>
          </div>
        </div>

        <Separator className="mt-8 bg-white/12" />
        <p className="mt-6 text-center text-sm text-white/60">
          {year} {churchInfo.name}. Designed for a modern ministry presence in Hyderabad.
        </p>
      </SiteContainer>
    </footer>
  );
}
