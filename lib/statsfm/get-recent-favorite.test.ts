import { afterEach, beforeEach, expect, mock, spyOn, test } from "bun:test";

mock.module("server-only", () => ({}));
const { getRecentFavorite } = await import("./get-recent-favorite");
const originalUsername = process.env.STATSFM_USERNAME;

beforeEach(() => {
  process.env.STATSFM_USERNAME = "bagoesrex";
});

afterEach(() => {
  mock.restore();
  if (originalUsername === undefined) delete process.env.STATSFM_USERNAME;
  else process.env.STATSFM_USERNAME = originalUsername;
});

test("a blank or invalid username skips the request", async () => {
  const fetchMock = spyOn(globalThis, "fetch").mockResolvedValue(
    Response.json({}),
  );
  for (const username of [" ", ".", ".."]) {
    process.env.STATSFM_USERNAME = username;
    expect(await getRecentFavorite()).toEqual({
      track: null,
      profileUrl: null,
    });
  }
  expect(fetchMock).not.toHaveBeenCalled();
});

test("returns the four-week favorite with hourly revalidation", async () => {
  const track = { name: "Thunderclouds", artists: [{ name: "Sia" }] };
  const fetchMock = spyOn(globalThis, "fetch").mockResolvedValue(
    Response.json({ items: [{ position: 1, track }] }),
  );
  expect((await getRecentFavorite()).track?.name).toBe("Thunderclouds");
  expect(fetchMock).toHaveBeenCalledWith(
    "https://api.stats.fm/api/v1/users/bagoesrex/top/tracks?range=weeks",
    expect.objectContaining({
      next: { revalidate: 3600 },
      signal: expect.any(AbortSignal),
    }),
  );
});

test("upstream failures retain the profile link", async () => {
  const fetchMock = spyOn(globalThis, "fetch");
  spyOn(console, "warn").mockImplementation(() => {});
  const fallback = { track: null, profileUrl: "https://stats.fm/bagoesrex" };
  for (const status of [403, 429, 500]) {
    fetchMock.mockResolvedValueOnce(new Response(null, { status }));
    expect(await getRecentFavorite()).toEqual(fallback);
  }
  fetchMock.mockResolvedValueOnce(new Response("not JSON"));
  expect(await getRecentFavorite()).toEqual(fallback);
  fetchMock.mockRejectedValueOnce(new DOMException("Timeout", "TimeoutError"));
  expect(await getRecentFavorite()).toEqual(fallback);
});
