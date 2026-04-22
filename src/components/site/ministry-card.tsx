import Image from "next/image";
import Link from "next/link";
import type { MinistryItem } from "@/content/site-content";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type MinistryCardProps = {
  ministry: MinistryItem;
};

export function MinistryCard({ ministry }: MinistryCardProps) {
  const Icon = ministry.icon;

  return (
    <Card className="hover-lift overflow-hidden rounded-[1.5rem] border-0 bg-white py-0 ring-[1px] ring-[color:var(--color-line)] soft-shadow-sm sm:rounded-[1.75rem]">
      <div className="relative h-48 sm:h-52">
        <Image
          src={ministry.image}
          alt={ministry.title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>
      <CardHeader className="px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(79,47,116,0.08)] text-[color:var(--color-plum)]">
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl font-semibold text-[color:var(--color-ink)] sm:text-2xl">
          {ministry.title}
        </CardTitle>
        <CardDescription className="text-sm font-medium uppercase tracking-[0.18em] text-[color:var(--color-gold)]">
          {ministry.audience}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-5 pb-4 sm:px-6">
        <p className="text-sm leading-7 text-[color:var(--color-muted)]">
          {ministry.description}
        </p>
      </CardContent>
      <CardFooter className="flex-col items-start gap-3 border-t border-[color:var(--color-line)] bg-[rgba(79,47,116,0.03)] px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="text-sm font-medium text-[color:var(--color-muted)]">
          Open to connect
        </span>
        <Button
          asChild
          variant="link"
          className="h-auto p-0 text-[color:var(--color-plum)]"
        >
          <Link href="/contact">
            Learn more
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
