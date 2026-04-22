import Image from "next/image";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  priority?: boolean;
};

export function SiteLogo({ className, priority = false }: SiteLogoProps) {
  return (
    <div
      className={cn(
        "logo-breathe group relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white/80 ring-1 ring-[color:var(--color-line)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_top,rgba(201,146,55,0.22),transparent_62%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <Image
        src="/logo/bpr-gospel.jpg"
        alt="BPF Gospel Square logo"
        fill
        priority={priority}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.045]"
        sizes="44px"
      />
    </div>
  );
}
