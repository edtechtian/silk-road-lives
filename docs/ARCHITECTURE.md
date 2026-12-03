# Full edition architecture

Independent of `../Silk Road Adventure/`; its code and storage are untouched.

- `content/sources.js`: nine scoped sources, locators and human-review fields.
- `content/eras.js`, `characters.js`: period-bound places and 20 complete fictional profiles.
- `content/events.js`: Aran’s original six scenes, stable IDs for existing saves.
- `content/stories.js`: 19 distinct four-scene lives. Builders share structure, explicit language cards, source-linked insights, trade-offs, conditional contact choices and callbacks. Scenarios and the two primary consequences are individually authored.
- `content/vocabulary.js`, `learning.js`, `network.js`: 30 words, inquiry prompts, maps and four object traces. Silk supports Han and Tang. Other object selection switches to its compatible map period.
- `core.js`: deterministic transitions, conditions, bounded indicators, strict replay and export. No DOM, network or randomness.
- `app.js`: dynamic counts, local writing, notebook, tracing, profile comparison and two/three played-record comparison. It reads stored decisions and writing without inventing student explanations.
- `assets/`, `build_assets.py`: original schematic SVG portraits and landscapes.
- `build_standalone.py`: embeds every script, style and SVG into portable HTML.

## Save replay and migration

Storage key `silk-road-lives.v1` and schema version 1 remain stable. Original character/event/choice IDs are preserved. Reconstruction adds empty new draft fields while retaining existing decisions, writing, reflections, archives, vocabulary and inquiry. The v0.1 fixture was generated from the preceding release’s code/data, covering a conditional consequence and a completed archive.

Imports reconstruct indicators, flags and encounters by replaying valid choices. Impossible branches fail before replacement. Rendered text is escaped. New journeys archive up to 20 snapshots and retain comparison/network/object notes. Reset removes only this project’s key.

## Content boundaries

All stories are playable; human teacher review is pending. Source checking is distinct from approval. Background cards describe institutional summaries or what a historical account reports, with its viewpoints and uncertainty. Personal scenes are fiction, not documented journeys or claims of religious uniformity.

Maps show regional networks, not exact routes. Object traces combine possible handovers without claiming one shipment followed every step. Illustrations are not archaeological evidence. Time/distance are compressed; no one-day intercontinental trip is claimed.
