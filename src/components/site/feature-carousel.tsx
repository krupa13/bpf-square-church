"use client";

import type { ReactNode, TouchEvent } from "react";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FeatureCarouselProps = {
  titles: string[];
  children: ReactNode;
  className?: string;
};

export function FeatureCarousel({
  titles,
  children,
  className,
}: FeatureCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const slides = Array.isArray(children) ? children : [children];
  const totalSlides = Math.min(titles.length, slides.length);
  const currentIndex = totalSlides ? Math.min(activeIndex, totalSlides - 1) : 0;

  function goToPrevious() {
    setActiveIndex((current) =>
      current === 0 ? totalSlides - 1 : current - 1,
    );
  }

  function goToNext() {
    setActiveIndex((current) =>
      current === totalSlides - 1 ? 0 : current + 1,
    );
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const distance = touchStartX.current - touchEndX;

    if (Math.abs(distance) > 40) {
      if (distance > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    touchStartX.current = null;
  }

  if (!totalSlides) {
    return null;
  }

  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--color-gold)]">
            Church highlights
          </p>
          <p className="mt-2 text-sm text-[color:var(--color-muted)]">
            Feature {currentIndex + 1} of {totalSlides}
          </p>
        </div>
        {totalSlides > 1 ? (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outlinePlum"
              size="icon"
              className="rounded-full"
              aria-label="Show previous feature"
              onClick={goToPrevious}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outlinePlum"
              size="icon"
              className="rounded-full"
              aria-label="Show next feature"
              onClick={goToNext}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        ) : null}
      </div>

      <div
        className="overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out [will-change:transform]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.slice(0, totalSlides).map((slide, index) => (
            <div key={titles[index]} className="min-w-full">
              <div className="min-h-[18rem] sm:min-h-[20rem]">
                {slide}
              </div>
            </div>
          ))}
        </div>
      </div>

      {totalSlides > 1 ? (
        <div className="flex items-center justify-center gap-2">
          {titles.slice(0, totalSlides).map((title, index) => (
            <button
              key={title}
              type="button"
              aria-label={`Go to ${title}`}
              aria-pressed={index === currentIndex}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                index === currentIndex
                  ? "w-8 bg-[color:var(--color-plum)]"
                  : "w-2.5 bg-[rgba(79,47,116,0.18)] hover:bg-[rgba(79,47,116,0.32)]",
              )}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
