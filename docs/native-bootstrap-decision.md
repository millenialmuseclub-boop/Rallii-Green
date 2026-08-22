# Native bootstrap decision gate

## Current state

Green is store-facing web/PWA ready but does not yet contain signed iOS or Android projects. Creating those projects requires one permanent application identifier and signing ownership. The identifier must not be guessed because changing it later creates a different store app.

## Required owner decisions

Confirm:

1. Permanent reverse-domain identifier, used by Apple, Google and Capacitor (example format only: `com.company.ralliigreen`).
2. Apple Developer team/account owner.
3. Google Play developer account owner.
4. Public monitored support email or form.
5. Legal business/controller name and privacy-policy effective date.
6. Whether iPad is supported at launch.

## Recommended architecture

Use Capacitor 8 with reproducible `ios/` and `android/` projects after the identifier is approved. Do not set Capacitor `server.url` to production as a shortcut. First make the relevant Next routes compatible with a bundled static export, keep the hosted Vercel app as the canonical public/privacy/support surface, and test maps and partner links in native WebViews.

The native release should request no dangerous permissions. External booking and official-source URLs must open safely outside the app. Add universal/app links only after domain association files and the permanent identifier exist.

## Version-one native acceptance gate

- Release identifier and signing confirmed.
- Capacitor projects generated and committed.
- Bundled app opens without a network connection to an intentional offline state.
- Network recovery, external links, map fallback and local persistence verified.
- Android targets the Google Play API level required at submission time.
- iOS privacy manifest validates and accurately describes required-reason APIs and data practices.
- No undeclared permissions or SDK data collection.
- App icon, adaptive icon and splash assets rendered on physical devices.
- VoiceOver/TalkBack, dynamic text, contrast, safe areas, rotation and tablet layouts checked.
- Signed AAB uploaded to Play internal testing.
- Signed archive uploaded to TestFlight.
- Store metadata, privacy/data-safety forms, ratings, screenshots and reviewer notes completed.
- Crash-free physical-device smoke test passes before production submission.

## OTA boundary

Do not add OTA code until a family-wide provider and policy are approved. JavaScript updates must not change the app’s primary purpose, bypass review, or introduce undeclared native capabilities. Native plugins, permissions, entitlements, SDKs and privacy-manifest changes require a new store binary.
