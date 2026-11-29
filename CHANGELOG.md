# Changelog

All notable changes to RideTracker are documented here.

## [1.1.2] — 2026-11-29

### Fixed

- Regenerated the npm lockfile with Linux optional dependencies so Docker `npm ci` installs reproducibly in production.

## [1.1.1] — 2026-11-29

### Security

- Updated Next.js, Drizzle ORM, Zod, and Vitest to patched versions.
- Removed the unused `drizzle-kit` toolchain and its vulnerable transitive `esbuild` loader.
- Verified the dependency tree with `npm audit`: no known vulnerabilities.

## [1.1.0] — 2026-11-29

This release consolidates the production MVP after the `v1.0.0` baseline.

### Added

- Multi-user authentication with isolated parks, visits, ratings, and statistics.
- Authenticated JSON and CSV export, plus CSV/JSON history import with preview and duplicate detection.
- Offline ride check-ins with an idempotent browser queue and automatic synchronization.
- Background enrichment and live wait-time polling with durable jobs, retries, provider cooldowns, and wait history.
- Spanish localization and a responsive ride-tracking experience.
- Dashboard analytics, country summaries, ride rankings, and an interactive park map.
- Production Docker deployment and operational checks for the Oracle host.

### Changed

- Enrichment is fail-soft: unavailable public providers do not block catalog usage.
- Stale wait observations are ignored and provider requests are deduplicated.
- The production runtime uses a non-root `nextjs` user and persists SQLite data under `./data`.

### Release verification

Run the complete local validation before publishing the release:

```powershell
npm run typecheck
npm run lint
npm run test
npm run build
```

Before deployment, back up the server's `data/` directory. The deployment script is fast-forward-only and refuses to overwrite a dirty server checkout:

```bash
export APP_SESSION_SECRET="<configured-secret>"
export RIDE_TRACKER_DIR="$HOME/ridetracker"
export RIDE_TRACKER_URL="http://localhost:3000"
bash scripts/deploy-oracle.sh
```

If the deployment fails, inspect the printed Compose status and logs, then restore the previous checkout and database backup before restarting the stack. Do not delete SQLite files without a verified backup.
