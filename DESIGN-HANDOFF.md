# Website design handoff · December 13, 2026

## Next session — homepage concepts

Start with the user's new ideas and the current Home view at desktop and phone widths. The current design is the published baseline. Explore alternatives locally before publishing a selected direction.

The workspace remote is `MAdil45/madil1`. The live root site deploys from `MAdil45/madil45.github.io`; pushing only to the workspace remote updates the project site. The independent `MAdil45/globe-portfolio-template` has its own demo and fictional content. The root repository's `homepage-before-globe-2026-12-13` tag preserves the earlier academic homepage.

The latest release includes a globe favicon and wheel controls for Featured Research, the research year rail, and Projects. The live portfolio and template passed Chrome checks at 1440 px and 390 px (mobile emulation), including favicon loading, featured details, wheel navigation, and horizontal overflow. Local Projects design experiments are separate from the published carousel.

## Home overview and featured work · December 13

Open `index.html` for the portrait, introduction, research interests, and contact links. Home replaces the standalone Contacts panel. Featured Research includes the Lake Champlain forecast and water-quality emulator publications, GeoS2Py, and the Sentinel-2 chlorophyll project. Hover or focus a card for its summary, then open Details for the full title, figure, keywords, and source. Phones show one expanded card at a time. GeoS2Py links to the public AGU abstract while the code is in development.

`home.css` and `home.js` control the overview and featured cards. The cards reuse the records from Research and Projects.

## Projects panel

Open `index.html#projects`. The carousel contains ten projects and starts with GeoS2Py. The Filters button reveals live title search, a year slider, and a category slider with icons. Opening it compacts the cards and detail preview. All three filters work together. Selecting a card shows its summary, keywords, available links, and an enlargable image when available.

The AI Usage Widget card and detail view share the supplied app screenshot. GeoS2Py is in development and links only to public background material. Keep unpublished details and code private. Project years follow repository creation dates, except GeoS2Py, which uses the year of its public AGU abstract.

`projects.js` and `projects.css` control the carousel, drawer, and preview. The collection and its local images live in `design-concepts/projects/records.js` and `design-concepts/projects/media/`. Chrome checks covered search, combined filters, empty results, card selection, and compact layouts at widths of 320, 390, 820, and 1440 pixels.

## Research panel

Open `index.html#research` for the year timeline, publication and abstract filters, and inline article details. Use public research material.

Muhammad Adil’s [Google Scholar profile](https://scholar.google.com/citations?user=SyKq5A4AAAAJ&hl=en) is the source for citation counts. Use the all-time profile total and the cited-by value for each matching work. The snapshot lives in `design-concepts/research/records.js` alongside the research entries. A missing count displays a Scholar link.

The timeline runs from 2018 to the current year and opens on the latest year. The right-hand filter switches between all works, publications, and abstracts. Up to three cards are visible before the list scrolls. Selecting a work opens its details alongside the list on desktop and below it on narrow screens.

The current collection has 19 works. Each detail includes takeaways, keywords, source links, and an enlargable local graphic from `assets/research/`. Three graphics reproduce credited paper figures (Missisquoi Bay forecasts, the water-model framework, and Roman Urdu sentiment architecture). The other 16 are labeled original schematics. The December 12 Scholar snapshot records 57 total citations.

## Current design

- Home opens the overview and featured work. Three labeled controls follow the globe’s curve. About opens a rounded rectangular card with a soft green reflected edge.
- The About card contains a circular portrait, name centered over the candidate line, biography, four interest tags, and three degrees with university links. The two rows reveal once when About opens. Reduced-motion users see the content immediately.
- Profile sizing: the portrait scales from 96 to 176 CSS pixels at the default font size. The interests and education rows each have 32 pixels of space above them. The layers icon centers vertically against the entire interests row, including wrapped tags.
- The globe spins until interaction. Drag to explore and scroll or pinch for satellite detail. Clicking the right side resumes the current overview or pulls back from a close-up over the location being explored.

Home and About rise from below. Research and Projects slide in from the right as the desktop globe shrinks. The incoming panel and globe scale together over 1.55 seconds. The map canvas keeps a stable resolution during the transition. Reduced-motion visitors see the destination directly.

## Files and verification

- `index.html` holds the panel content, icons, navigation, and source links. `style.css` controls responsive layout and one-time reveals. `site.js` handles panel selection and browser history. `globe.js` handles map imagery, gestures, and rotation.
- `research.js` and `research.css` control the timeline and detail pane. All 19 graphics were checked in Chrome at desktop and phone widths.
- Open the HTML file directly for a local preview. Close-up imagery uses online tile services. Imagery acknowledgments are in `README.md`.
- Chrome checks passed at widths of 320, 390, 701, 820, 995, and 1440 pixels. Checks covered portrait sizing, both row gaps, icon centering within one pixel, timeline overflow, navigation, and reduced motion.
