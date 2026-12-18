# Movix — Stories worth finding

A film and television discovery project by Saif Mahammed. The charcoal-and-amber redesign includes a cinematic poster stage, working search forms, movie/TV navigation, responsive menus, and clear data-unavailable states. Manrope and Sora are hosted locally.

## Development

Use Node.js 24, then `npm ci`, `npm test`, and `npm run dev`. `npm run build` produces `dist/`.

Set `TMDB_TOKEN` on the server. Existing Vercel installations using `VITE_APP_TMDB_TOKEN` are supported on the server for migration. The client never imports a provider token and only requests `/api/tmdb`. Do not put real credentials in source control. Without a configured provider, the interface explains that the movie library is unavailable rather than fabricating movie results.

The Vercel function and Netlify function call a fixed-host, allowlisted TMDB adapter with bounded query inputs and request timeouts. The Vercel handler additionally has a per-instance rate limit; configure account-level quotas/rate limiting for production traffic. `vercel.json` and `netlify.toml` preserve SPA routes and the API endpoint.

## Validation

The adapter tests cover host/path restrictions, query filtering, and missing-configuration behavior. The production build, desktop/mobile layouts, search navigation, and missing-provider UI are checked. Live data requires a valid TMDB token; no fake fixture data ships in production.

This product uses the TMDB API but is not endorsed or certified by TMDB.
