import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <Badge
        variant="outline"
        className="rounded-full border-[color:var(--color-line)] bg-white/80 px-4 py-1 text-[0.72rem] font-semibold tracking-[0.24em] uppercase text-[color:var(--color-plum)]"
      >
        {eyebrow}
      </Badge>
      <h2 className="text-balance text-4xl font-semibold tracking-tight text-[color:var(--color-ink)] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-8 text-[color:var(--color-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
