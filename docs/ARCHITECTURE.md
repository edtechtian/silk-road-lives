# Silk Road Lives · First playable milestone

The existing `../Silk Road Adventure/` was inspected as a read-only reference: README, content.js, core.js, app.js, styles.css and the standalone builder. Its source files, game rules and storage remain separate.

- `content/`: teacher-editable bilingual objects; explicit pinyin; era-bound characters and events; evidence provenance and human-review status. Research briefs cannot start a story.
- `core.js`: deterministic state transitions, bounded narrative indicators, conditions, journal records, strict save replay, import/export. No DOM, networking or random outcomes.
- `app.js`: accessible rendering, local interactions, translations, notebook, object tracing, comparison and storage feedback.
- `assets/`: original schematic SVG artwork, not historical reconstructions.
- `build_standalone.py`: embeds every script, stylesheet and illustration in one portable HTML file, with no server dependency.
- `tests/`: validation and exhaustive reachable-branch checks with Node’s built-in runner.

## Content gate

One playable story first: TANG-MERCHANT-01, six scenes. The Han and Yuan selectors preview period-specific networks and research briefs. Four western character briefs are present (Roman, Byzantine, Venetian and European religious traveller); they cannot be played and do not claim an arrival in China. Comparison of these briefs is explicitly a comparison of plans, not of completed experiences.

The fictional merchant’s current scene location is the Samarkand region; the oasis scene is an unnamed imagined district. The schematic network is not a travel log. Time and distance are compressed, not represented as a literal one-day intercontinental trip.

Teacher review is `pending` throughout this development preview. Checked source pages do not equal teacher approval. Content must be reviewed before classroom release. The teacher page surfaces this gate; deployment is prepared but not performed.

## Save replay

`silk-road-lives.v1` stores authored decisions and writing. Imports reconstruct numerical status, flags and encounters by replaying valid choices and checking conditions. Writing is escaped when rendered. A malformed backup is rejected before any current state changes. A new journey archives the current writing (up to 20 local records) and retains inquiry notes. A reset removes only this game’s key.

## Next content phase

After teacher playtesting: revise the first story, then author Kucha and Dunhuang stories, source the Mediterranean profiles in specialist collections, and add period-compatible Han/Yuan scenes. Do not enable a character merely by setting `playable` without scenes and source review.
