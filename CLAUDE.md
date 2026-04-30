# Project context for Claude Code

Persistent context that should follow this repo across machines. Local
per-machine notes can still live in Claude Code's memory dir; anything
that belongs to the *project itself* goes here.

## Design decisions

### Mobile native-app handoff: trust Universal Links, don't interstitial
The redirect worker (`apps/redirect/src/worker.js`) returns a plain 302 to
the long URL. iOS Universal Links and Android App Links already route
short links into the native app (YouTube, Twitter/X, Spotify, Reddit,
etc.) when the app is installed.

Do **not** add a custom-scheme JS interstitial (`location.replace("youtube://...")`
with a setTimeout fallback). Two failure modes:

1. Modern app versions don't reliably register the legacy custom schemes,
   so the scheme nav can fail silently.
2. When the fallback fires, `location.replace(webUrl)` is a *programmatic*
   navigation — iOS specifically does NOT trigger Universal Link handling
   for those (only user-tap navigations). Users land in mobile Safari
   instead of the native app.

This was tried and reverted on 2026-04-30 after a confirmed regression on
YouTube. Only revisit if there's a specific platform with no Universal
Link support.

## Future work

### Namespaced short URLs: `/{username}/{code}`
When user management ships (roadmap "User accounts & sign-in"), short
URLs move from `to.kanto.workers.dev/{code}` to
`to.kanto.workers.dev/{username}/{code}`. Shortcode uniqueness becomes
**scoped per user**, not global.

Touchpoints when that work begins:
- **Postgres**: add `user_id` to the link row; uniqueness constraint on
  `(user_id, code)` instead of `code` alone.
- **KV key shape**: change from `{code}` to `{username}/{code}` (or
  `{user_id}:{code}`) so the worker reads by the namespaced key.
- **Worker routing**: parse `/{username}/{code}` instead of `/{code}`.
- **Write API**: `POST /shorten` requires auth and stamps the caller's
  namespace into the new link.
- **Legacy / anonymous links**: decide whether to reserve a namespace
  (e.g. `/u/{code}`) for already-issued pre-account links, or migrate
  them to a system user.

Don't implement until user-accounts work begins — flag it during that
design discussion.

## Operational notes

### Deploying the worker
The `deploy` script in `apps/redirect/package.json` collides with pnpm's
built-in `pnpm deploy` subcommand. Always use `run` to disambiguate:

```bash
pnpm --filter @url-shortener/redirect run deploy
# or from repo root:
pnpm deploy:redirect
```
