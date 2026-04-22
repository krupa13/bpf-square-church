"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPinned, Menu } from "lucide-react";
import { SiteLogo } from "@/components/site/site-logo";
import { churchInfo, navLinks } from "@/content/site-content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-section sticky top-0 z-50 pt-4">
      <div className="rounded-[1.75rem] border border-[color:var(--color-line)] bg-white/88 px-4 py-3 backdrop-blur-sm soft-shadow-sm sm:rounded-full sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
            <SiteLogo priority />
            <div className="min-w-0">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[color:var(--color-muted)]">
                Hyderabad
              </p>
              <p className="truncate text-base font-semibold text-[color:var(--color-ink)] sm:text-lg">
                {churchInfo.name}
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative text-[color:var(--color-muted)] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[color:var(--color-plum)] after:transition-all hover:text-[color:var(--color-plum)] hover:after:w-full",
                    isActive && "text-[color:var(--color-plum)] after:w-full",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Button asChild variant="plum" size="xl" className="button-sheen">
              <Link href="/contact">
                Plan Your Visit
                <MapPinned className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outlinePlum" size="icon-lg" className="shrink-0 rounded-full">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-l border-[color:var(--color-line)] bg-white/95 px-1 backdrop-blur-xl"
            >
              <SheetHeader className="px-5 pt-6">
                <SheetTitle className="text-left text-xl font-semibold text-[color:var(--color-ink)]">
                  {churchInfo.name}
                </SheetTitle>
                <SheetDescription className="text-left text-[color:var(--color-muted)]">
                  Navigate through the church website.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-2 px-4 pb-6">
                {navLinks.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "rounded-2xl px-4 py-3 text-sm font-medium text-[color:var(--color-muted)] transition-colors hover:bg-[rgba(79,47,116,0.05)] hover:text-[color:var(--color-plum)]",
                        pathname === item.href &&
                          "bg-[rgba(79,47,116,0.07)] text-[color:var(--color-plum)]",
                      )}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <div className="mt-4 flex flex-col gap-3 px-1">
                  <SheetClose asChild>
                    <Button asChild variant="plum" size="xl" className="button-sheen w-full">
                      <Link href="/contact">Plan Your Visit</Link>
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
