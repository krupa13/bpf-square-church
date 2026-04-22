import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactMap } from "@/components/contact/contact-map";
import { PageHero } from "@/components/site/page-hero";
import { SiteContainer } from "@/components/site/site-container";
import { churchInfo, contactDetails, pageHeroEyebrows } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={pageHeroEyebrows.contact}
        title="We would love to hear from you and help you feel at home."
        description="Reach out for prayer, first-time visit details, ministry questions, or any help you need finding your place at BPF Gospel Square."
      />

      <SiteContainer className="section-space defer-render grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-[color:var(--color-line)] bg-white p-5 soft-shadow-sm sm:rounded-[1.75rem] sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(79,47,116,0.08)] text-[color:var(--color-plum)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-gold)]">
                      {item.label}
                    </p>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="inline-flex flex-wrap items-center gap-2 text-base leading-7 text-[color:var(--color-ink)] hover:text-[color:var(--color-plum)]"
                      >
                        {item.value}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <p className="text-base leading-7 text-[color:var(--color-ink)]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <ContactForm />
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <ContactMap />
      </SiteContainer>

      <SiteContainer className="section-space defer-render">
        <div className="rounded-[1.75rem] bg-[color:var(--color-plum)] px-5 py-7 text-white soft-shadow sm:rounded-[2rem] sm:px-8 sm:py-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold-soft)]">
            Visiting in person
          </p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
            Find us at {churchInfo.city} and let us know you are coming.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/78 sm:leading-8">
            If you are planning a first visit, send us a quick message and we will help
            you with directions, service timing, children&apos;s ministry details, and parking information.
          </p>
        </div>
      </SiteContainer>
    </>
  );
}
