import { AboutPreview } from "@/components/home/about-preview";
import { EventsPreview } from "@/components/home/events-preview";
import { HomeHeroSection } from "@/components/home/home-hero-section";
import { MinistriesPreview } from "@/components/home/ministries-preview";
import { SermonsPreview } from "@/components/home/sermons-preview";
import { ServiceTimesSection } from "@/components/home/service-times-section";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <AboutPreview />
      <ServiceTimesSection />
      <MinistriesPreview />
      <EventsPreview />
      <SermonsPreview />
    </>
  );
}
