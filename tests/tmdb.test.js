import test from "node:test";
import assert from "node:assert/strict";
import { buildTmdbUrl, requestTmdb } from "../server/tmdb.js";
test("only the fixed movie API host and supported paths are permitted", () => {
  for (const path of [
    "https://evil.example/search/multi",
    "//127.0.0.1/configuration",
    "/account",
    "/movie/12/../../account",
  ])
    assert.throws(() => buildTmdbUrl(path));
  assert.equal(
    buildTmdbUrl("/search/multi?query=hello", { page: 2 }).href,
    "https://api.themoviedb.org/3/search/multi?query=hello&page=2",
  );
});
test("unsupported query values do not pass through", () => {
  const url = buildTmdbUrl("/movie/123", { api_key: "evil", page: 1 });
  assert.equal(url.searchParams.has("api_key"), false);
  assert.throws(() => buildTmdbUrl("/discover/movie", { page: -1 }));
});
test("missing configuration returns an honest error without leaking keys", async () => {
  const old = process.env.TMDB_TOKEN,
    legacy = process.env.VITE_APP_TMDB_TOKEN;
  delete process.env.TMDB_TOKEN;
  delete process.env.VITE_APP_TMDB_TOKEN;
  try {
    assert.equal((await requestTmdb("/configuration")).status, 503);
  } finally {
    if (old !== undefined) process.env.TMDB_TOKEN = old;
    if (legacy !== undefined) process.env.VITE_APP_TMDB_TOKEN = legacy;
  }
});
