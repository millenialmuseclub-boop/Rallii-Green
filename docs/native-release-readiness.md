# Native and release readiness

## Current release type

The foundation is a responsive Next.js web/PWA application deployable through the same Vercel convention as Rail. Ordinary web releases are traceable through the package version and deployment commit.

Phase 2 catalogue, destination, collection, photography, search/filter, and ordinary React/CSS changes are web-only today and would generally be OTA-safe after a family OTA provider exists. This phase adds no permissions, plugins, manifests, native SDKs, capabilities, or signing changes.

## Deferred native decision

No production identifier is guessed. Before adding Capacitor, confirm one namespace across Apple, Google Play, and `capacitor.config.*`. Candidate examples are deliberately non-authoritative.

Decide whether Green will use a static Next export bundled into Capacitor or a native shell pointed at hosted web content. Validate every route, image, map, and offline expectation against that choice. Then add reproducible `ios/` and `android/` projects, icons, splash assets, signing through CI secrets, device QA, and store metadata.

## OTA classification

- OTA-safe after a provider is approved: compatible React/CSS/copy/prepared-data changes.
- Native store build: plugins, permissions, manifests/plists, SDKs, entitlements, capabilities, signing, bundle/application identifiers.

There is no OTA provider in Rail today, so none is configured here. Choose one family-wide rather than creating a Green-only mechanism.

## Permissions and privacy

V1 requests no location, contacts, advertising ID, or account data. Course Mode is manual. The library remains on-device. A future location feature requires an explicit user entry point, platform descriptions, battery review, store-policy review, and a manual fallback.

## Store checklist

Confirm identifiers; Apple/Google developer ownership; version/build policy; signing; privacy policy/support URLs; App Privacy/Data Safety; age/content rating; phone/tablet screenshots; accessibility; offline and external-link behavior; map attribution; TestFlight/internal testing; AAB production build; review notes; and physical-device QA.
