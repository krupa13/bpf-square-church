import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <Card
      className={cn(
        "hover-lift h-full rounded-[1.75rem] border-0 bg-[color:var(--color-panel)] py-0 ring-[1px] ring-[color:var(--color-line)] soft-shadow-sm",
        className,
      )}
    >
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(201,146,55,0.12)] text-[color:var(--color-gold)]">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-2xl font-semibold text-[color:var(--color-ink)]">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)]">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
