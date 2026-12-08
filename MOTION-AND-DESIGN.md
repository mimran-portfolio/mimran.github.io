# Design and motion implementation

This release continues the recovered editorial portfolio and the owner's rejection of green accents. Graphite, soft cobalt, cool paper and real client artwork form the visual system. Manrope is self-hosted with its OFL license; Georgia supplies the editorial italic. Brand-specific colors belong to the work, not the global UI.

The implementation preserves 17 case routes, direct contact, fuzzy search, filters, saved work, grid/list layouts, sorting, film playback and real image galleries. All substantive content is generated as HTML. No invented campaign dashboard, portrait, testimonial or outcome is used.

| Interaction | Purpose | Behavior and fallback |
| --- | --- | --- |
| Project display | Connect the hero directly to real work | Three authentic project images, explicit selector buttons, left/right/Home/End keyboard selection and horizontal pointer gesture. Finite 520ms change and 900ms entrance. Static first image without JavaScript. |
| Bounded depth | Give the displayed artifact a physical presentation | Fine-pointer tilt is limited to 3 degrees across the full image, scheduled in requestAnimationFrame. Coarse-pointer and reduced-motion visitors receive the stable layout. |
| Work reveals | Establish hierarchy as work enters view | One finite 650ms transform/opacity reveal per card, then observer disconnect. Content starts visible and never waits on an animation. |
| Process | Connect capabilities to actual evidence | Six concise steps link to real cases, beside a genuine RAYA application. Sticky artifact on desktop, normal-flow composition on mobile. |
| Guide viewer | Make brand decisions legible | Real selected By RAYA/Vemoo guideline pages, select/previous/next controls, descriptive captions and PhotoSwipe zoom. All selected pages remain available without JavaScript. |
| Gallery | Inspect original work details | Lazy-loaded PhotoSwipe core; zoom, keyboard, touch, visible mobile Previous/Next, Escape and focus restoration. Direct image links remain usable without the library. |
| Case navigation | Support reading and orientation | Contents links, native scroll, reading progress, related cases and next project. No pinned-scroll sequence. |
| Search and project brief | Make enquiry and discovery easier | Local fuzzy search, URL filters and device-only shortlist. Brief builder creates an email draft or copies text; it never reports a sent message. |

`prefers-reduced-motion` cancels optional animation and disables tilt/smooth scrolling. No autoplay audio, infinite decorative animation, WebGL dependency, custom cursor or scroll hijacking is used. `boot.js` establishes enhanced layout before the first CSS paint to prevent filter/navigation layout shifts; its watchdog restores the static layout if the application module fails to initialize.

Source ownership: `scripts/build.mjs` is the static template layer; `data/projects.json` is the canonical content; `src/client.js` handles core interactions; `src/studio.js` handles the new display/guide motion; CSS is in `public`. Build checks measure all shipped CSS files and both initial/lazy JavaScript separately.
