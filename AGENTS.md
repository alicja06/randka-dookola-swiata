# Project rules

- Keep country-data regression tests beside the data modules using `node:test` and run them with `bun test`; this validates destination coverage without introducing a test dependency or additional type declarations.
- Keep the shared album on its own public, session-aware page with one root session subscriber; country drawing stays usable without sign-in.
- Use generated browser clients with RLS for album data and private storage with expiring photo URLs; membership is established only through atomic database functions.
- Load Three.js only inside the globe's browser effect and share cached geography with the fullscreen SVG map; this keeps WebGL out of SSR and avoids duplicate geography downloads.
- Use react-zoom-pan-pinch for the fullscreen map's pan and pinch gestures; maintained gesture handling prevents page scrolling and abrupt trackpad zoom.
- Each active US date destination lists all states it marks in src/data/us-states.ts, with regression tests enforcing complete, non-overlapping coverage; retired single-state and group names remain map aliases so saved memories stay accessible.
- Multi-country dates list their members in src/data/country-groups.ts, and map/album code resolves outlines only through destinationGeo; one saved destination name then highlights and opens every member country.
