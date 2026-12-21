# MarTwin Business Hub

Commercial management platform. Status: planning / foundation.

## Isolation contract

- Existing corporate application stays at repository root; do not move or modify its app, public assets, lockfile, Next configuration, Render configuration or CI without explicit review.
- Hub uses its own npm workspace and lockfile under business-hub/. Separate frontend, API and database packages.
- Before merging, verify root TypeScript discovery excludes Hub sources and existing build, brand checks and all E2E tests pass. Keep Hub CI separate.
- No production deployment or paid infrastructure until approved.
- Repository is public: never commit credentials, real client records, commercial quotes, database dumps or private environment files. Use synthetic fixtures only. Enforce server-side authorization and separate secrets at runtime.

## Proposed stack

Node.js 24, Next.js, TypeScript, NestJS, PostgreSQL, Prisma, Jest and Playwright. Verify supported dependency versions and installed framework documentation before implementation.

## Sprint 1 acceptance

Independent workspace, reproducible lockfile, local database, authenticated protected routes, dashboard, lint and tests, separate CI and unchanged corporate regression suite. None of these implementation checks are claimed complete by this document.
