import Image from "next/image";
import Link from "next/link";
import type { SermonItem } from "@/content/site-content";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type SermonCardProps = {
  sermon: SermonItem;
  featured?: boolean;
};

export function SermonCard({ sermon, featured = false }: SermonCardProps) {
  if (featured) {
    return (
      <Card className="overflow-hidden rounded-[1.75rem] border-0 bg-white py-0 ring-[1px] ring-[color:var(--color-line)] soft-shadow sm:rounded-[2rem]">
        <div className="relative min-h-[24rem] sm:min-h-[25rem]">
          <Image
            src={sermon.image}
            alt={sermon.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,15,22,0.04),rgba(18,15,22,0.78))]" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-gold-soft)] sm:text-sm sm:tracking-[0.24em]">
              Featured sermon
            </p>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">
              {sermon.title}
            </h3>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/75 sm:text-sm sm:tracking-[0.18em]">
              {sermon.speaker} • {sermon.scripture}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/78 sm:leading-7">
              {sermon.description}
            </p>
            <Button
              asChild
              variant="outlinePlum"
              size="xl"
              className="button-sheen mt-5 w-full border-white/10 bg-white text-[color:var(--color-plum)] sm:mt-6 sm:w-auto"
            >
              <Link href="/contact">
                Watch message
                <PlayCircle className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="hover-lift overflow-hidden rounded-[1.5rem] border-0 bg-white py-0 ring-[1px] ring-[color:var(--color-line)] soft-shadow-sm sm:rounded-[1.75rem]">
      <div className="grid gap-0 md:grid-cols-[11.5rem_1fr] lg:grid-cols-[13rem_1fr]">
        <div className="relative min-h-44 sm:min-h-48 md:min-h-full">
          <Image
            src={sermon.image}
            alt={sermon.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 30vw"
          />
        </div>
        <CardContent className="flex flex-col justify-center p-5 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-gold)]">
            {sermon.scripture}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-[color:var(--color-ink)] sm:text-2xl">
            {sermon.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-[color:var(--color-plum)]">
            {sermon.speaker}
          </p>
          <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:leading-7">
            {sermon.description}
          </p>
        </CardContent>
      </div>
    </Card>
  );
}
