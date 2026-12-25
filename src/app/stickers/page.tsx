import type { Metadata } from "next";
import Link from "next/link";
import { StickerWorkbench } from "@/components/StickerWorkbench";

export const metadata: Metadata = {
  title: "Stickers — AniStix",
  description:
    "Browse, search, customize, and copy TSX or SVG for all 62 AniStix anime stickers.",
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

        <div className="flex flex-col gap-4 rounded-2xl border border-as-line bg-as-surface px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h1 className="inline-block rounded-xl bg-as-accent px-3.5 py-1 text-xl font-black tracking-tight uppercase text-as-accent-text sm:text-2xl">
              Sticker Collection
            </h1>
            <p className="mt-2.5 text-xs text-as-text sm:text-sm">
              Tap any sticker to customize size, background, or copy TSX / SVG.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 self-start rounded-xl bg-as-well/70 px-4 py-2.5 sm:self-auto">
            <div className="text-center">
              <div className="font-mono text-base font-bold text-as-text-strong">
                62
              </div>
              <div className="text-[10px] font-medium uppercase tracking-wider text-as-text-faint">
                Stickers
              </div>
            </div>
            <div className="h-6 w-px bg-as-line-faint" aria-hidden="true" />
            <div className="text-center">
              <div className="font-mono text-base font-bold text-as-text-strong">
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
