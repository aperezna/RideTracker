# RideTracker Next Product Improvements
Branch: `iteration-3-dashboard`
Objective: Implement the six user-approved product improvements for alerts, analytics, live data visibility, park visits, data quality, and backups.
Delivery: staged inline work units; preserve existing local changes and validate each unit before publication.
Test runner: `npm run typecheck && npm run lint && npm test -- --run && npm run build`

## Specs

1. **S1 — Wait-time alerts**
   - User-approved improvement: "Avisar cuando una atracción baje de cierto límite" and "Avisarme cuando esté por debajo de 20 minutos".
   - Add authenticated, ownership-scoped wait-time alert preferences without exposing one user's data to another user.
   - Acceptance: users can create, view, update, and disable a threshold alert for an owned ride; the worker evaluates eligible observations without duplicate alert spam.

2. **S2 — Expanded analytics dashboard**
   - User-approved improvement: "Mejor momento del día para visitar cada atracción", "Evolución de colas por parque", and "Comparación entre visitas".
   - Add useful analytics derived only from persisted visits, ride experiences, and wait observations.
   - Acceptance: analytics remain ownership-scoped, show empty states, and do not claim conclusions when insufficient observations exist.

3. **S3 — Automatic refresh and data transparency**
   - User-approved improvement: "Añadiría auto-refresh configurable cada 5 o 15 minutos y mostraría claramente la hora de última actualización".
   - Add a configurable client refresh for live park data and explicit provider/observation age presentation.
   - Acceptance: refresh is opt-in/configurable, does not create uncontrolled requests, and distinguishes current, cached, and historical data.

4. **S4 — Mobile visit mode**
   - User-approved improvement: "Modo visita" with "Vista móvil simplificada para usar dentro del parque", "Check-in rápido", "atracciones favoritas", "cola actual" and "próximas atracciones".
   - Add a focused mobile visit workflow using existing visit and check-in boundaries.
   - Acceptance: the flow works on narrow screens, preserves offline check-in behavior, and does not duplicate ride logs on retry.

5. **S5 — Data quality and provider confidence**
   - User-approved improvement: "Mostrar proveedor, antigüedad y fiabilidad del dato" and "Diferenciar claramente ‘dato actual’, ‘dato cacheado’ y ‘última observación histórica’".
   - Expose source, observed time, freshness, and unavailable/stale states consistently in the park and ride views.
   - Acceptance: stale or missing provider data is visible as such and never presented as current live data.

6. **S6 — Backup and restoration**
   - User-approved improvement: "Backup automático de SQLite", "Descarga manual y restauración controlada".
   - Add safe, authenticated backup download and controlled restoration with validation and explicit confirmation.
   - Acceptance: backups are ownership-scoped where applicable, invalid payloads are rejected, restoration cannot silently overwrite data, and operational documentation explains recovery.

## Tasks

- T1 — S1 — inline — done — per-ride threshold alerts, worker evaluation, duplicate suppression, and bilingual control; typecheck and 60 tests pass.
- T2 — S2 — inline — done — expanded analytics adds best queue hours and visit comparisons; typecheck and 60 tests pass.
- T3 — S3/S5 — inline — done — configurable 5/15-minute client auto-refresh plus persisted observation age and stale/current labels; typecheck and 60 tests pass.
- T4 — S4 — inline — done — dedicated mobile visit mode summary, favorite toggles, favorite-first ordering, and next-attraction count; existing offline queue preserved.
- T5 — S6 — inline — done — authenticated backup center with explicit restore confirmation and transactional replacement; typecheck and 60 tests pass.
- T6 — S1-S6 — inline — done — typecheck, lint, 60 tests, build, diff check, and README/task documentation pass; publication remains a separate decision.

## Log

- L1 — User request (2026-11-22):
  "guau las 6 mejoras me parecen increibles, podemos hacerlas todos"
- L2 — Authorized scope: implement all six improvements previously proposed by the assistant. Product details not explicitly fixed by the user remain implementation assumptions and must be kept safe, ownership-scoped, reversible, and documented.
- L3 — Existing worktree contains pending user-requested changes for 15-minute wait polling, README documentation, and larger enrichment textareas; preserve them and include them in the next authorized publication decision.
- L4 — T1 implementation: added ownership-scoped `wait_time_alerts`, threshold control on ride detail, worker evaluation on persisted observations, and re-trigger only after the queue rises above the threshold. Existing database bootstrap and integration expectations were updated.
- L5 — T3 implementation started: park live-data refresh now supports opt-in 5-minute and 15-minute browser refresh intervals, persisted in local storage; automatic refresh is disabled by default.
- L6 — T2 implementation: analytics now reports lowest observed queue hours and a visit comparison ranking based on persisted experiences and laps, with bilingual dashboard labels.
- L7 — T3/S5 implementation completed: park pages use the latest persisted observation timestamp, expose provider age, and label observations older than 20 minutes as old; README documents automatic refresh behavior.
- L8 — T5 implementation: Import now includes authenticated JSON backup download and a confirmation-gated restore request; API refuses restore requests without `confirm: true`, and README documents the destructive replacement semantics.
- L9 — T4 implementation: visit pages now expose a mobile-oriented visit toolbar, persist ride favorites, put favorites and unvisited attractions first, and keep the existing offline/idempotent check-in path intact.
- L10 — Final local validation: `npm run typecheck`, `npm run lint`, `npm test -- --run`, `npm run build`, and `git diff --check` pass. No commit, push, or production deployment was performed.

## Risk

Risk: item 1 (alerts and thresholds affect user-visible behavior and stored preferences), item 3 (shared live-data refresh and public provider contract), item 4 (offline/concurrent check-ins), item 5 (backup and restoration affect persisted data and recovery).
