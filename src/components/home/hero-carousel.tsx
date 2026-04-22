"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPinned, PlayCircle } from "lucide-react";
import { heroSlides } from "@/content/site-content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = heroSlides[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-[1.9rem] border border-[color:var(--color-line)] bg-white soft-shadow sm:rounded-[2.4rem]">
      <div className="pointer-events-none absolute right-6 top-8 hidden h-24 w-24 rounded-full bg-[rgba(244,223,182,0.22)] blur-2xl md:block lg:right-10 lg:top-12 lg:h-32 lg:w-32 floating-orb" />
      <div className="relative min-h-[42rem] overflow-hidden sm:min-h-[40rem] lg:min-h-[35rem]">
        {heroSlides.map((slide, index) => (
          <article
            key={slide.title}
            className={`absolute inset-0 will-change-transform will-change-opacity transition-[opacity,transform] duration-700 ${
              index === activeIndex
                ? "opacity-100 scale-100"
                : "pointer-events-none opacity-0 scale-[1.02]"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,18,33,0.84)_0%,rgba(26,18,33,0.56)_48%,rgba(26,18,33,0.16)_100%)]" />
          </article>
        ))}

        <div className="relative z-10 grid min-h-[42rem] items-center gap-6 px-5 py-8 sm:min-h-[40rem] sm:px-8 sm:py-10 lg:min-h-[35rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-12 lg:py-14">
          <div className="max-w-2xl self-center pt-4 text-white sm:pt-6 lg:pr-4">
            <Badge className="animate-fade-up rounded-full bg-white/12 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold-soft)] sm:px-4 sm:text-[0.72rem]">
              {activeSlide.eyebrow}
            </Badge>
            <h1 className="animate-fade-up delay-1 text-balance mt-4 text-4xl leading-[1.02] font-semibold sm:text-5xl md:text-6xl lg:text-7xl">
              {activeSlide.title}
            </h1>
            <p className="animate-fade-up delay-2 mt-5 max-w-xl text-sm leading-7 text-white/78 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
              {activeSlide.description}
            </p>
            <div className="animate-fade-up delay-3 mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button asChild variant="plum" size="xl" className="button-sheen w-full sm:w-auto">
                <Link href={activeSlide.ctaHref}>
                  {activeSlide.cta}
                  <MapPinned className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl" className="w-full sm:w-auto">
                <Link href={activeSlide.secondaryHref}>
                  {activeSlide.secondary}
                  <PlayCircle className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="animate-fade-up delay-4 w-full self-end justify-self-stretch rounded-[1.6rem] border border-white/12 bg-white/10 p-4 text-white backdrop-blur-sm sm:rounded-[2rem] sm:p-6 lg:mr-2 lg:max-w-[34rem] lg:justify-self-end lg:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--color-gold-soft)] sm:text-sm sm:tracking-[0.26em]">
                Highlight
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveIndex((current) =>
                      current === 0 ? heroSlides.length - 1 : current - 1,
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/10 hover:-translate-y-0.5 hover:bg-white/16 sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() =>
                    setActiveIndex((current) => (current + 1) % heroSlides.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/10 hover:-translate-y-0.5 hover:bg-white/16 sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-5 max-w-md text-2xl leading-tight font-semibold sm:text-3xl">
              {activeSlide.highlight}
            </p>
            <div className="mt-5 rounded-[1.25rem] bg-[rgba(255,255,255,0.12)] p-4 sm:mt-6 sm:rounded-[1.5rem] sm:p-5">
              <p className="text-base font-semibold sm:text-lg">
                Sunday at 8:00 AM, 10:00 AM, 6:00 PM
              </p>
              <p className="mt-2 text-sm leading-6 text-white/74 sm:leading-7">
                Worship services, prayer ministry, and a warm welcome for first-time guests.
              </p>
            </div>
            <div className="mt-6 flex justify-center gap-2">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`Go to ${slide.title}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-10 bg-[color:var(--color-gold-soft)]"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
