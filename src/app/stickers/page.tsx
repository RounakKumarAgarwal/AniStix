import type { Metadata } from "next";
import Link from "next/link";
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
            <h1 className="inline-block rounded-lg bg-as-brand-red px-3.5 py-1 text-xl font-black tracking-tight uppercase text-white sm:text-2xl">
              Sticker Collection
            </h1>
            <p className="mt-2.5 text-xs text-as-text sm:text-sm">
              Tap any sticker to customize size, background, or copy TSX / SVG.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-as-line-faint bg-as-well/70 px-4 py-2.5 sm:self-auto">
            <div className="text-center">
              <div className="font-mono text-base font-bold text-as-brand-red">
                62
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-as-text-faint">
                Stickers
              </div>
            </div>
            <div className="h-6 w-px bg-as-line-faint" aria-hidden="true" />
            <div className="text-center">
              <div className="font-mono text-base font-bold text-as-brand-cobalt">
                7
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-as-text-faint">
                Packs
              </div>
            </div>
          </div>
        </div>
      </div>
      <StickerWorkbench />
    </div>
  );
}
