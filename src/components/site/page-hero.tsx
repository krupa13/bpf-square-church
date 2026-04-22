import { SectionHeading } from "@/components/site/section-heading";
import { SiteContainer } from "@/components/site/site-container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <SiteContainer className="pt-8 sm:pt-10">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[color:var(--color-line)] bg-white/85 px-5 py-10 backdrop-blur-sm soft-shadow sm:rounded-[2rem] sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <div className="pointer-events-none absolute -left-12 top-6 h-24 w-24 rounded-full bg-[rgba(201,146,55,0.12)] blur-2xl sm:h-32 sm:w-32 sm:blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-[rgba(79,47,116,0.12)] blur-2xl sm:h-44 sm:w-44 sm:blur-3xl" />
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="relative z-10 max-w-3xl [&_h2]:text-3xl sm:[&_h2]:text-4xl md:[&_h2]:text-5xl [&_p]:text-sm [&_p]:leading-7 sm:[&_p]:text-base sm:[&_p]:leading-8"
        />
      </div>
    </SiteContainer>
  );
}
