import type { Metadata } from "next";
import Link from "next/link";
import { InstallationSection } from "@/components/InstallationSection";
import { StickerWorkbench } from "@/components/StickerWorkbench";

export const metadata: Metadata = {
  title: "Stickers",
  description:
    "Browse, search, and customize all 62 AniStix anime, manga, and Y2K stickers. Adjust size, background, and animation speed, then copy TSX or download SVG.",
  keywords: [
    "anime stickers",
    "y2k stickers",
    "react sticker library",
    "svg sticker pack",
    "anistix stickers",
    "copy tsx sticker",
    "manga stickers",
  ],
  openGraph: {
    title: "Stickers | AniStix",
    description:
      "Browse, search, and customize all 62 AniStix anime, manga, and Y2K stickers.",
  },
};

export default function StickersPage() {
  return (
    <div className="pt-22 sm:pt-26">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-as-text-faint transition-transform duration-150 hover:-translate-x-0.5 hover:text-as-text-strong"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border-2 border-as-line bg-as-surface px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-as-text-strong sm:text-3xl">
              Sticker{" "}
              <span className="relative inline-block text-as-brand-red">
                Collection
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-1 rounded-full bg-as-brand-cobalt"
                />
              </span>
            </h1>
            <p className="mt-2 text-xs text-as-text sm:text-sm">
              Tap any sticker to customize size, background, or copy TSX / SVG.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2.5 self-start sm:self-auto">
            <div className="flex items-baseline gap-1.5 rounded-xl border-2 border-[#121218] bg-as-brand-red px-3.5 py-2 text-white in-[.dark]:border-[#09090e]">
              <span className="font-mono text-base font-black">62</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/95">
                Stickers
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 rounded-xl border-2 border-[#121218] bg-as-brand-cobalt px-3.5 py-2 text-white in-[.dark]:border-[#09090e]">
              <span className="font-mono text-base font-black">7</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/95">
                Packs
              </span>
            </div>
          </div>
        </div>
      </div>
      <StickerWorkbench />
      <InstallationSection />
    </div>
  );
}
