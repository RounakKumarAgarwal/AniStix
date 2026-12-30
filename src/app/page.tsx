import type { Metadata } from "next";
import { BrowseStickersSection } from "@/components/BrowseStickersSection";
import { DropInPreviewSection } from "@/components/DropInPreviewSection";
import { HeroSection } from "@/components/HeroSection";
import { HomeFaqSection } from "@/components/HomeFaqSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { SponsorsSection } from "@/components/SponsorsSection";

export const metadata: Metadata = {
  title: "AniStix | Expressive Anime & Y2K Stickers for React",
  description:
    "Drop 62 expressive anime, manga, and Y2K streetwear stickers directly into React and Next.js. Tree-shakeable ESM components with live TSX copy and SVG export.",
  keywords: [
    "AniStix",
    "anime stickers for React",
    "y2k stickers",
    "manga ui",
    "react sticker components",
    "nextjs svg stickers",
    "streetwear web design",
  ],
  openGraph: {
    title: "AniStix | Expressive Anime & Y2K Stickers for React",
    description:
      "Drop 62 expressive anime, manga, and Y2K streetwear stickers directly into React and Next.js.",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* Band 1: Live Drop-in React Code & Preview */}
      <DropInPreviewSection />

      {/* Band 2: ANISTIX Sticker Playground Showcase */}
      <ShowcaseSection />

      {/* Band 3: 5xl Dark Blue — Sponsor */}
      <SponsorsSection />

      {/* FAQ Section on normal canvas background */}
      <HomeFaqSection />

      {/* Band 5: Try It Out CTA */}
      <BrowseStickersSection />
    </div>
  );
}
