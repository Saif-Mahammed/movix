export function buildTmdbUrl(resource, params = {}) {
  const parsed = new URL(resource, "https://api.themoviedb.org");
  if (
    parsed.origin !== "https://api.themoviedb.org" ||
    !/^\/(?:configuration|genre\/(?:movie|tv)\/list|trending\/(?:movie|tv)\/(?:day|week)|(?:movie|tv)\/(?:upcoming|popular|top_rated|\d+(?:\/(?:videos|credits|recommendations|similar))?)|search\/multi|discover\/(?:movie|tv))$/.test(
      parsed.pathname,
    )
  )
    throw new Error("Unsupported resource.");
  const allowed = new Set([
    "query",
    "page",
    "sort_by",
    "with_genres",
    "language",
  ]);
  const output = new URL("https://api.themoviedb.org/3" + parsed.pathname);
  const values = { ...Object.fromEntries(parsed.searchParams), ...params };
  for (const [key, value] of Object.entries(values)) {
    if (allowed.has(key)) {
      const text = String(value);
      if (text.length > 200) throw new Error("Parameter too long.");
      if (
        key === "page" &&
        (!/^\d+$/.test(text) || Number(text) < 1 || Number(text) > 500)
      )
        throw new Error("Invalid page.");
      output.searchParams.set(key, text);
    }
  }
  return output;
}
export async function requestTmdb(resource, params = {}, fetcher = fetch) {
  let url;
  try {
    url = buildTmdbUrl(resource, params);
  } catch {
    return { status: 400, body: { error: "Invalid movie request." } };
  }
  const token = process.env.TMDB_TOKEN || process.env.VITE_APP_TMDB_TOKEN;
  if (!token)
    return {
      status: 503,
      body: { error: "The movie library is temporarily unavailable." },
    };
  try {
    const response = await fetcher(url, {
      headers: { Authorization: "Bearer " + token, Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Upstream unavailable");
    return { status: 200, body: await response.json() };
  } catch {
    return {
      status: 502,
      body: { error: "The movie library is temporarily unavailable." },
    };
  }
}
