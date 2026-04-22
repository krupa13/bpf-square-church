import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    default: "BPF Gospel Square",
    template: "%s | BPF Gospel Square",
  },
  description:
    "A polished multi-page church website frontend for BPF Gospel Square in Hyderabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", "font-sans", geist.variable)}
    >
      <body className="min-h-full bg-background text-foreground">
        <div className="relative min-h-screen overflow-x-clip">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top_left,rgba(201,146,55,0.18),transparent_24%),radial-gradient(circle_at_top_right,rgba(79,47,116,0.12),transparent_28%)]" />
          <SiteHeader />
          <div className="pb-24">{children}</div>
          <SiteFooter />
        </div>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
