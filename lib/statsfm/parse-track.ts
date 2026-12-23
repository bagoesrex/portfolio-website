export interface RecentFavorite {
  name: string;
  artist: string;
  imageUrl: string | null;
  spotifyUrl: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string {
  return typeof value === "string" && value.length <= 500 ? value.trim() : "";
}

function getArtwork(albums: unknown): string | null {
  if (!Array.isArray(albums)) return null;

  for (const album of albums) {
    if (
      !isRecord(album) ||
      typeof album.image !== "string" ||
      album.image.length > 2048 ||
      !URL.canParse(album.image)
    )
      continue;
    const url = new URL(album.image);
    if (url.search || url.hash || url.pathname.endsWith("/")) continue;
    if (
      url.href.startsWith("https://i.scdn.co/image/") ||
      url.href.startsWith("https://is1-ssl.mzstatic.com/image/thumb/")
    )
      return url.href;
  }
  return null;
}

export function parseTrack(payload: unknown): RecentFavorite | null {
  if (!isRecord(payload) || !Array.isArray(payload.items)) return null;
  const first = payload.items.find(
    (item) => isRecord(item) && item.position === 1,
  );
  const track: unknown = first?.track;
  if (!isRecord(track) || !Array.isArray(track.artists)) return null;

  const name = readText(track.name);
  const artist = track.artists
    .filter(isRecord)
    .map((artist) => readText(artist.name))
    .filter(Boolean)
    .join(", ");
  if (!name || !artist) return null;

  const ids = isRecord(track.externalIds) ? track.externalIds.spotify : null;
  const id =
    Array.isArray(ids) &&
    ids.find(
      (value) => typeof value === "string" && /^[A-Za-z0-9]{22}$/.test(value),
    );
  return {
    name,
    artist,
    imageUrl: getArtwork(track.albums),
    spotifyUrl: id ? `https://open.spotify.com/track/${id}` : null,
  };
}
