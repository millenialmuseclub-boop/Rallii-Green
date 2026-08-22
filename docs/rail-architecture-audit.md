# Rallii Rail architecture audit

Audited against the sibling `Rallii` repository on 2026-08-21 before Green implementation.

## Shared architecture worth reusing

- Next.js App Router, React, TypeScript, Tailwind/PostCSS, prepared typed editorial data, and MapLibre.
- Data-driven route/profile templates, central repository lookup, static params, and source attribution.
- Mobile-first four-destination navigation, compact contextual detail header, editorial cards, Georgia/Arial type pairing, warm paper surfaces, restrained green, square/lightly rounded controls, and safe-area handling.
- Two-experience comparison without declaring a winner.
- Versioned, local-first, account-free personal library with server-safe browser guards.
- Prepared editorial geography and graceful map failure rather than live navigation.
- Quiet entitlement boundary and separate commercial placements.

## Components that generalize cleanly

`RouteCard → CourseCard`, `RouteMedia → CourseVisual`, `CompareJourneys → CompareCourses`, `RouteMap → CourseMap`, `ScenicTimeline → CourseJourney`, `RideMode → CourseMode`, `TravelLibrary → CourseLibrary`, `PrimaryNavigation/SiteHeader → family shell`, and route validation/search → course repository tests/search.

## Green-specific components

Course Profile, Course Character, Signature Hole cards, access/green-fee facts, golf-specific source freshness, manual hole progression, Want to Play/Played mutual exclusivity, and played-course geography.

## Data-model mapping

`RailRoute.summary → Course identity/location/access`; `stops/landmarks → signature holes`; `timelineEntries → journey chapters`; `bestSideSegments → hole/course intelligence`; `journeyInformation → at-a-glance/know-before`; `geoJsonPath → future reviewed hole/course geometry`; `sources → operational/editorial sources`.

## Map, persistence, native, OTA, and release findings

Rail uses MapLibre with OpenFreeMap and defensive error states. Green mirrors that provider and treatment. Rail stores a versioned local library under `rallii:travel-library`; Green uses the isolated `rallii-green:course-library` namespace.

Contrary to the initial brief’s assumptions, the audited Rail tree is Next.js rather than Vite and contains no Capacitor config, iOS project, Android project, OTA provider, native release scripts, or GitHub Actions. Rail documents PWA and Vercel deployment readiness only. Green therefore does not invent a conflicting native or OTA implementation. The recommended next native milestone is a family-level decision: either make the existing Next app statically exportable for Capacitor or adopt a server-hosted native shell strategy, then choose identifiers and OTA provider once store records exist.

## Proposed Green structure

`src/types` for golf-native records; `src/data` for reviewed curated content; `src/lib` and `src/hooks` for product-neutral local state; `src/components` for reusable editorial primitives and golf experiences; `src/app` for task routes; `test` for repository and persistence invariants; `docs` for architecture and release decisions.

## Risks and dependencies

- Course-specific photography must be licensed and locally registered before documentary imagery replaces intentional placeholders.
- Fees, access, closures, and policies require recurring verification.
- A course-point map is implemented; authoritative hole geometry/offline maps require sourced spatial data.
- Capacitor and OTA cannot be responsibly finalized until the Next/static-export decision, store identifiers, signing ownership, and provider are approved.
