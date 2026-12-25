import Image from "next/image";
import Link from "next/link";
import {
  AshenVow,
  Buffering,
  GitBotWave,
  Jinx,
  NahLarp,
  NoodlePanic,
} from "anistix";
import { CopyButton } from "@/components/CopyButton";
import { FaqSection } from "@/components/FaqSection";

const FAQS = [
  {
    q: "How do I install and use AniStix in React or Next.js?",
    a: 'Install the package with pnpm add anistix (or npm i anistix), then import any sticker by name such as import { Jinx } from "anistix". It supports React 18+ and Next.js App Router with tree-shakeable ESM exports.',
  },
  {
    q: "Can I customize sticker size and animation speed?",
    a: "Yes. Pass size (in pixels) and className to any sticker component, or use the interactive preview on the Stickers page to tweak size, stage background, and CSS animation speed.",
  },
  {
    q: "Can I copy TSX or download raw SVG files?",
    a: "Every sticker card on the Stickers page lets you copy a ready-to-use TSX snippet in one click. Vector stickers also support direct .svg file download.",
  },
  {
    q: "Is AniStix free for personal and commercial projects?",
    a: "Yes. AniStix is open-source under the MIT License and free to use in personal, open-source, and commercial React applications.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute left-1/2 top-1/2 h-44 w-[220vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[atan2(100vh,100vw)] border-t-4 border-t-[#dc2626] border-b-4 border-b-[#2563eb] bg-[#09090b] in-[.dark]:bg-[#141418]" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-14 text-center sm:px-6 sm:pt-28 sm:pb-16">
          <div className="as-animate-in relative w-full max-w-4xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-6 z-10 -rotate-12 scale-75 sm:left-4 sm:-top-6 sm:scale-90 md:scale-100"
            >
              <NahLarp size={104} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-4 z-10 rotate-12 scale-75 sm:right-6 sm:-top-5 sm:scale-90 md:scale-100"
            >
              <Buffering size={100} />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 -bottom-5 z-10 -rotate-6 scale-75 sm:right-10 sm:-bottom-6 sm:scale-90 md:scale-100"
            >
              <NoodlePanic size={100} />
            </div>
            <Image
              src="/hero-anistix-sticker.webp"
              alt="AniStix — Anime stickers for React UI"
              width={1829}
              height={860}
              preload
              unoptimized
              className="relative h-auto w-full object-contain"
            />
          </div>

          <p className="as-animate-in mt-6 max-w-lg rounded-full border-2 border-dotted border-as-line bg-as-surface px-5 py-2 text-xs font-semibold text-as-text-strong sm:text-sm">
            62 expressive anime stickers for React &amp; Next.js.
          </p>

          <div className="as-animate-in mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/stickers"
              className="inline-flex h-10 items-center justify-center rounded-full border-2 border-[#09090b] bg-[#b91c1c] px-6 text-xs font-black uppercase tracking-wider text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
            >
              Browse 62 Stickers
            </Link>
            <CopyButton
              text="pnpm add anistix"
              label="pnpm add anistix"
              className="h-10 rounded-full border-2 px-5 font-mono transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
            />
          </div>
        </div>
      </section>

      {/* Band 1: Normal Canvas — Editorial Sticker Showcase */}
      <section className="relative overflow-hidden border-t border-as-line bg-as-canvas text-as-text-strong">
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block"
          >
            <div className="absolute -left-2 top-8 -rotate-12">
              <AshenVow size={124} />
            </div>
            <div className="absolute right-4 top-6 rotate-12">
              <Jinx size={128} />
            </div>
            <div className="absolute bottom-6 left-10 rotate-6">
              <GitBotWave size={108} />
            </div>
            <div className="absolute bottom-8 right-12 -rotate-6">
              <NahLarp size={112} />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-as-text-faint">
              7 Curated Packs · Tree-Shakeable ESM
            </p>
            <h2 className="mt-3 text-4xl font-black uppercase leading-[0.95] tracking-tight text-as-text-strong sm:text-6xl">
              Drop Anime Stickers Into React
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-as-text">
              No bloated icon packs or messy SVG setup. Import any of 62 expressive ronin, halftone, streetwear, and dev stickers directly as a React component.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-as-line-faint pt-6 text-left font-mono text-xs sm:grid-cols-3">
              <div>
                <span className="font-bold text-as-text-strong">01. INSTALL</span>
                <p className="mt-1 text-as-text-faint">pnpm add anistix</p>
              </div>
              <div>
                <span className="font-bold text-as-text-strong">02. IMPORT</span>
                <p className="mt-1 text-as-text-faint">{`import { Jinx } from "anistix"`}</p>
              </div>
              <div>
                <span className="font-bold text-as-text-strong">03. SHIP</span>
                <p className="mt-1 text-as-text-faint">Copy TSX or download SVG</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: 5xl Dark Blue — Sponsor */}
      <section id="sponsor" className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="rounded-3xl border-2 border-[#09090b] bg-[#1e40af] px-6 py-12 text-white sm:px-10 sm:py-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#bfdbfe]">
                Open Slots · Community Backed
              </span>
              <h2 className="mt-2 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl">
                Sponsors
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#dbeafe]">
                Put your product, dev tool, or brand in front of React &amp; Next.js developers. All slots are currently open — claim a spot and get a shoutout on X.
              </p>
            </div>
            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#09090b] bg-white px-6 text-xs font-black uppercase tracking-wider text-[#09090b] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
            >
              𝕏 Contact on Twitter
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((slot) => (
              <a
                key={slot}
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-36 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dotted border-white p-4 text-center text-white transition-transform duration-200 ease-out hover:-rotate-2 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span className="flex size-10 items-center justify-center rounded-full border-2 border-dotted border-white font-mono text-xl font-bold text-white transition-transform duration-200 ease-out group-hover:scale-110">
                  +
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Your Logo
                </span>
                <span className="relative h-4 overflow-hidden text-[11px] text-[#dbeafe]">
                  <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-4">
                    Slot 0{slot}
                  </span>
                  <span className="block font-mono font-bold text-white transition-transform duration-200 ease-out group-hover:-translate-y-4">
                    Claim →
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#3b82f6] pt-6 text-xs text-[#dbeafe]">
            <span className="font-mono">
              Includes homepage placement + X / Twitter shoutout
            </span>
            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-bold text-white hover:underline"
            >
              DM @Holyarsenic on X →
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section on normal canvas background */}
      <section id="faq" className="relative bg-as-canvas text-as-text-strong">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="mb-8 text-center text-3xl font-black tracking-tight text-as-text-strong sm:text-4xl">
            Common Questions
          </h2>

          <FaqSection items={FAQS} />
        </div>
      </section>
    </div>
  );
}
