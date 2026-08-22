# Rallii Green

Rallii Green is the golf vertical of the Rallii family: an editorial discovery app for understanding remarkable golf courses, planning the experience, and remembering places played. The current curated catalogue contains 18 courses across seven destination clusters, four editorial collections, explainable course relationships, and a rights-aware local media registry.

It mirrors the proven Rallii Rail architecture: Next.js App Router, React, TypeScript, Tailwind/PostCSS, MapLibre, prepared typed content, responsive web/PWA behavior, and a versioned local-first personal library.

## Run

```bash
npm install
npm run dev
```

No environment variables or accounts are required for V1.

## Verify

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

See `docs/rail-architecture-audit.md` for the requested reference audit and `docs/native-release-readiness.md` for the Capacitor/OTA/store decision boundary.

## Media integrity

Course photographs are locally stored only after a reusable license is verified. Each published asset records creator, license, license URL, source page, access date, alt text, and reuse notes in `src/data/media.ts`. Courses without cleared documentary photography retain an explicitly labeled Rallii placeholder.
