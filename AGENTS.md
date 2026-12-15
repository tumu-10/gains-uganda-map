# Frontend conventions
- Define all visual color roles in global CSS and expose them in Tailwind; shared semantic variants keep navigation and image-overlay controls theme-aware.
- Keep the home development slideshow self-contained with its own playback controls and reduced-motion behavior so page text and photograph transitions remain independent.
- Derive homepage coverage counts from the prototype dataset rather than presenting unsupported impact totals.

- Keep sourced public programme summaries separate from prototype district counts; share one project detail viewer between the map and achievement pages so photo and source interactions stay consistent.
- Keep Leaflet imperative and client-lazy, with independently removable tile and marker layers; this avoids React map-context regressions and supports changing basemaps.
