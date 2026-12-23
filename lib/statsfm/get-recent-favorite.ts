import "server-only";

import { parseTrack, type RecentFavorite } from "./parse-track";

export async function getRecentFavorite(): Promise<{
  track: RecentFavorite | null;
  profileUrl: string | null;
}> {
  const username = process.env.STATSFM_USERNAME?.trim();
  if (!username || username === "." || username === "..") {
    return { track: null, profileUrl: null };
  }

  const user = encodeURIComponent(username);
  const profileUrl = `https://stats.fm/${user}`;
  try {
    const response = await fetch(
      `https://api.stats.fm/api/v1/users/${user}/top/tracks?range=weeks`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
    );
    if (response.ok) {
      return { track: parseTrack(await response.json()), profileUrl };
    }
    console.warn("stats.fm top tracks: HTTP", response.status);
  } catch (error) {
    console.warn(
      "stats.fm top tracks:",
      error instanceof Error ? error.name : "request failed",
    );
  }
  return { track: null, profileUrl };
}
