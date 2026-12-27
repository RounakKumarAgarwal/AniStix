import { NextResponse } from "next/server";

interface StatsPayload {
  stars: number | null;
  downloads: number | null;
}

async function fetchGitHubStars(): Promise<number | null> {
  try {
    const res = await fetch("https://api.github.com/repos/holyarsenic/AniStix", {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: unknown };
    return typeof data.stargazers_count === "number"
      ? data.stargazers_count
      : null;
  } catch {
    return null;
  }
}

async function fetchTotalNpmDownloads(): Promise<number | null> {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const res = await fetch(
      `https://api.npmjs.org/downloads/point/2024-01-01:${today}/anistix`,
      {
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { downloads?: unknown };
    return typeof data.downloads === "number" ? data.downloads : null;
  } catch {
    return null;
  }
}

export async function GET(): Promise<NextResponse<StatsPayload>> {
  const [stars, downloads] = await Promise.all([
    fetchGitHubStars(),
    fetchTotalNpmDownloads(),
  ]);

  return NextResponse.json(
    { stars, downloads },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
