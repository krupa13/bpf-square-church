import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MinistryCard } from "@/components/site/ministry-card";
import { PageHero } from "@/components/site/page-hero";
import { SiteContainer } from "@/components/site/site-container";
import { ministries, pageHeroEyebrows } from "@/content/site-content";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Ministries",
};

export default function MinistriesPage() {
  return (
    <>
      <PageHero
        eyebrow={pageHeroEyebrows.ministries}
        title="Find your place to grow, serve, and build meaningful relationships."
        description="Our ministries are shaped to care for children, youth, families, worship teams, and the city around us."
      />

      <SiteContainer className="section-space defer-render">
        <div className="grid gap-5 lg:grid-cols-3">
          {ministries.map((ministry) => (
            <MinistryCard key={ministry.title} ministry={ministry} />
          ))}
        </div>
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Pray with faith and expectancy before every ministry moment.",
            "Serve people personally, with humility, warmth, and consistency.",
            "Build teams that disciple others, not just deliver programs.",
          ].map((item, index) => (
            <div
              key={item}
              className="rounded-[1.75rem] border border-[color:var(--color-line)] bg-white p-6 soft-shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold)]">
                Step {index + 1}
              </p>
              <p className="mt-4 text-lg leading-8 text-[color:var(--color-ink)]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <div className="rounded-[2rem] border border-[color:var(--color-line)] bg-white px-6 py-8 soft-shadow">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold)]">
                Ready to join a ministry?
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[color:var(--color-ink)]">
                We can help you connect to a team that fits your season of life.
              </h2>
            </div>
            <Button asChild variant="plum" size="xl" className="button-sheen">
              <Link href="/contact">
                Connect with a leader
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SiteContainer>
    </>
  );
}
