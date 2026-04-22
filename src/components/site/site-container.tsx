import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type SiteContainerProps = ComponentPropsWithoutRef<"section">;

export function SiteContainer({
  className,
  children,
  ...props
}: SiteContainerProps) {
  return (
    <section className={cn("site-section", className)} {...props}>
      {children}
    </section>
  );
}
