import { expect, test } from "bun:test";
import { parseTrack } from "./parse-track";

const id = "4lJNen4SMTIJMahALc3DcB";
const track = {
  name: "Thunderclouds",
  artists: [{ name: "Sia" }, { name: "Diplo" }],
};
const second = { position: 2, track: { ...track, name: "Other" } };
const first = (extra: object) => ({
  position: 1,
  streams: null,
  track: { ...track, ...extra },
});

test("selects rank one and the first valid Spotify ID", () => {
  const item = first({
    externalIds: { spotify: ["../bad", id] },
    albums: [{ image: "https://i.scdn.co/image/cover" }],
  });
  expect(parseTrack({ items: [second, item] })).toEqual({
    name: "Thunderclouds",
    artist: "Sia, Diplo",
    imageUrl: "https://i.scdn.co/image/cover",
    spotifyUrl: `https://open.spotify.com/track/${id}`,
  });
});

test("never substitutes a lower rank for missing or invalid data", () => {
  for (const items of [
    [],
    [second],
    [null, first({ artists: [] }), second],
    [first({ name: " " })],
    [first({ artists: [null, { name: 42 }] })],
  ]) {
    expect(parseTrack({ items })).toBeNull();
  }
  expect(parseTrack(null)).toBeNull();
});

test("untrusted artwork and missing IDs do not hide the track", () => {
  for (const image of [
    "not a URL",
    "https://i.scdn.co.invalid/image/a",
    "https://user@i.scdn.co/image/a",
    "http://i.scdn.co/image/a",
    "https://i.scdn.co/image/a?x=1",
    "https://i.scdn.co/other/a",
  ]) {
    const item = first({ albums: [{ image }] });
    expect(parseTrack({ items: [item] })).toMatchObject({
      name: "Thunderclouds",
      imageUrl: null,
      spotifyUrl: null,
    });
  }
});

test("skips malformed artists and albums while preserving valid metadata", () => {
  const image = "https://is1-ssl.mzstatic.com/image/thumb/Music/cover.jpg";
  const item = first({
    artists: [null, { name: " Sia " }, { name: " " }],
    albums: [{ image: "broken" }, { image }],
    externalIds: { spotify: ["invalid"] },
  });
  expect(parseTrack({ items: [item] })).toMatchObject({
    artist: "Sia",
    imageUrl: image,
    spotifyUrl: null,
  });
});
