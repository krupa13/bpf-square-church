import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureCard } from "@/components/site/feature-card";
import { FeatureCarousel } from "@/components/site/feature-carousel";
import { PageHero } from "@/components/site/page-hero";
import { SiteContainer } from "@/components/site/site-container";
import {
  aboutHighlights,
  aboutStats,
  pageHeroEyebrows,
} from "@/content/site-content";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={pageHeroEyebrows.about}
        title="A church family committed to worship, discipleship, and compassionate city presence."
        description="We exist to help people know Jesus, grow in Scripture, serve each other with joy, and bless Hyderabad with faithful love."
      />

      <SiteContainer className="section-space defer-render grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="overflow-hidden rounded-[1.75rem] border border-[color:var(--color-line)] bg-white soft-shadow sm:rounded-[2rem]">
          <div className="relative min-h-[20rem] sm:min-h-[24rem] lg:min-h-[32rem]">
            <Image
              src="/banners/sunrise-city.svg"
              alt="BPF Gospel Square city backdrop"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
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

      <SiteContainer className="section-space defer-render">
        <div className="rounded-[1.75rem] border border-[color:var(--color-line)] bg-white px-5 py-7 soft-shadow sm:rounded-[2rem] sm:px-8 sm:py-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold)]">
                Our heartbeat
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[color:var(--color-ink)] sm:text-4xl">
                We believe church should feel rooted in truth and rich in belonging.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[color:var(--color-muted)] sm:text-base sm:leading-8">
                Across every ministry, we want people to experience biblical teaching,
                meaningful prayer, relational warmth, and practical opportunities to serve.
                Whether someone is newly exploring faith or has walked with Jesus for years,
                our prayer is that they encounter Christ and find a spiritual home.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.5rem] bg-[rgba(79,47,116,0.04)] p-5 ring-1 ring-[color:var(--color-line)]"
                >
                  <p className="text-3xl font-semibold text-[color:var(--color-plum)]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--color-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <div className="rounded-[1.75rem] bg-[color:var(--color-plum)] px-5 py-7 text-white soft-shadow sm:rounded-[2rem] sm:px-8 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold-soft)]">
                Visit this Sunday
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                We would love to welcome you in person.
              </h2>
            </div>
            <Button asChild variant="glass" size="xl" className="button-sheen w-full sm:w-auto">
              <Link href="/contact">
                Plan your first visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </SiteContainer>
    </>
  );
}
