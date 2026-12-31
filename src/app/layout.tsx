import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono, Permanent_Marker } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "AniStix | Anime & Y2K Stickers for React",
    template: "%s | AniStix",
  },
  description:
    "Open-source anime, manga, and Y2K sticker library for React and Next.js. Import 62 expressive, tree-shakeable sticker components, customize them live, copy TSX, or export SVG.",
  applicationName: "AniStix",
  keywords: [
    "AniStix",
    "anime stickers",
    "y2k stickers",
    "manga stickers",
    "react stickers",
    "nextjs stickers",
    "streetwear ui",
    "svg stickers",
    "react component library",
    "developer stickers",
    "halftone",
    "open source",
  ],
  authors: [{ name: "holyarsenic", url: "https://github.com/holyarsenic" }],
  creator: "holyarsenic",
  openGraph: {
    type: "website",
    siteName: "AniStix",
    title: "AniStix | Anime & Y2K Stickers for React",
    description:
      "Open-source anime, manga, and Y2K sticker library for React and Next.js. 62 expressive stickers ready to copy as TSX or export as SVG.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AniStix | Anime & Y2K Stickers for React",
    description:
      "Open-source anime, manga, and Y2K sticker library for React and Next.js.",
    creator: "@holyarsenic",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${permanentMarker.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-dvh flex-col bg-as-canvas selection:bg-as-accent-soft selection:text-as-text-strong">
        <Navbar />
        <main className="relative z-10 flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
