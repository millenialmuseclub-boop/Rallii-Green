# Rallii Green — Visual Parity with Rallii Rail

Continue from the current production-connected Rallii Green repository. This is a focused visual and editorial refinement phase—not the native-store phase. Preserve the geographic atlas, compact mobile structure, Plan monetization widgets, local persistence, verified media registry, and portfolio-only public-link rule.

## 1. Audit Rallii Rail and Green

Inspect the current Rallii Rail implementation as the quality reference, then compare it with every Green route. Identify the specific differences in photography, hierarchy, spacing, typography, motion, card composition, navigation polish, empty states, and editorial storytelling.

Reuse appropriate family-level design patterns and layout logic, but keep Green golf-specific. Do not modify Rallii Rail.

Before editing, inspect Git status and the installed Next.js documentation. Preserve unrelated and untracked work.

## 2. Photography expansion

Research and add as many additional exact-course documentary photographs as can be responsibly verified, prioritizing courses and geographic chapters that still use placeholders.

Search Wikimedia Commons, Geograph, Flickr Commons, official tourism libraries, and official course or press libraries with explicit reusable terms. Use Pexels only when the exact named course is provable.

Never assign generic golf scenery to a named course and never use AI-generated imagery as documentary photography.

For every approved image:

- store it locally
- optimize its dimensions and file size
- register course identity, local path, creator, license, license URL, source page, access date, alt text, caption, media role, focal point, dimensions, file size, and reuse notes
- render it through the shared image system with accurate responsive sizing and readable attribution

Retain the branded illustrated placeholder whenever identity or licensing is uncertain.

## 3. Photography at every meaningful touchpoint

Use the verified media registry consistently across:

- Discover features and geographic chapters
- Map markers, selected-course previews, and regional context
- Course Profiles
- Destinations
- Collections
- Trips
- Compare
- My Green
- Plan course context
- empty or starting states where an existing verified image adds meaning

Avoid showing the same photograph repeatedly within one viewport. Photography must support the editorial story, not act as decorative wallpaper.

## 4. Interactive-magazine refinement

Bring Green to the same perceived quality as Rallii Rail through restrained, reusable improvements:

- stronger cover and lead-story composition
- clearer type scale and editorial rhythm
- better captions and photography credits
- layered but readable map and course-preview treatments
- subtle transitions and tactile pressed, hover, focus, and selected states
- more deliberate section dividers and background changes
- polished loading, offline, empty, error, and placeholder treatments
- consistent card heights without padding incomplete grids with fake content

Keep the experience calm, premium, and useful. Avoid novelty animation, autoplay, carousels that move on their own, visual clutter, or gamification.

## 5. Mobile structure and density

Treat Green as a mobile app first. Audit representative iPhone and Android sizes and remove:

- excessive blank space
- long uninterrupted vertical sections
- crowded card groups
- tiny controls
- clipped text or imagery
- accidental horizontal overflow
- repeated introductory copy

Use bounded swipeable rails, progressive disclosure, tabs, accordions, compact editorial modules, or map/list switching where appropriate. Preserve scroll position and make horizontal rails visibly discoverable and keyboard accessible.

Do not introduce infinite scrolling, numbered pagination, or deeply nested navigation.

## 6. Route-by-route refinement

Refine and visually verify:

- Discover, especially the opening feature rail and chapter transitions
- Map, including regional storytelling and selected-course states
- Plan, including all monetization widgets and affiliate disclosures
- My Green, including empty and populated libraries
- Compare
- Destination, Collection, and Trip indexes and profiles
- Course Profiles and Course Mode
- About, Privacy, Support, offline, and invalid routes

All public family, company, and support links must point to https://jordypop.vercel.app/. Never expose or link to GitHub in the app.

## 7. Verification and deployment

Run:

```text
npm run typecheck
npm run lint
npm test
npm run build
```

Then perform desktop and mobile browser QA, checking navigation, keyboard access, touch targets, photographs, attributions, placeholders, Map, Plan widgets, persistence, invalid routes, hydration, console errors, broken media, and network failures.

Deploy to a Vercel preview first. After remote QA passes, push the verified revision to `main` and deploy production.

## 8. Final report

Provide:

- visual and structural improvements
- photography added with source and license links
- photography coverage and remaining honest placeholders
- changed files
- test and build results
- preview and production QA
- Git commit
- production URL
- remaining visual-parity gaps

Do not begin Capacitor or store submission work in this phase. Visual parity is complete only when the most important Green routes feel as deliberate, photographic, compact, and polished as Rallii Rail.
