# Silk Road Lives · 丝绸之路上的人

**v0.1: a complete first-story prototype, with western/Mediterranean expansion briefs.** Grade 6 PYP inquiry into Perspective, Connection and Change. HTML, CSS and vanilla JavaScript, with no framework, installation, account, backend, external API or analytics.

## Play

Double-click **Silk Road Lives.html**. This generated single file contains all code, styles and illustrations; it works without internet or a server. Keep it on a school device or USB drive.

Or open `index.html` with its sibling files and assets. For an optional local preview:

```sh
python3 -m http.server 8017 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8017`. Source links open external pages only when clicked and require internet. Loaded gameplay does not fetch external resources.

## This milestone

- One fully playable fictional Sogdian merchant, **TANG-MERCHANT-01**, 8th century CE: six scenes, 18 authored options (one conditionally available), meaningful trade-offs and later callbacks.
- All 567 reachable choice paths lead to final reflection. No money, leaderboard, timer or irreversible failure. Knowledge, Connections, Well-being and Influence describe fiction; they do not grade students.
- Han, Tang and Yuan selectors have independent period-specific map previews. Only the first Tang story starts gameplay. Other characters remain visibly labeled research briefs.
- Western research briefs: Roman merchant, Byzantine merchant, Venetian traveller-merchant and European religious traveller. No fictional arrival in China is passed off as established history. The Roman role focuses on intermediaries. Specific evidence for western profiles is still needed.
- A bidirectional schematic network and “Did every merchant travel the entire Silk Road?” inquiry. Not a map to scale, a fixed route or the protagonist’s itinerary. Baghdad appears only in the Tang/Yuan range; Tang includes the period after its foundation. Detailed western map links await specialist review.
- Follow the Object: source-linked **Han-context silk** relay and **Yuan-context ceramics** production/transport/port chain. These are possible teaching paths, not proven biographies of individual objects. Glass and spices remain research briefs until object-specific evidence is supplied.
- Chinese/English interface, 18 clickable Chinese vocabulary cards, explicit tone-marked pinyin and Japanese support; six sentence cards with full pinyin and English/Japanese. Beginner uses short scenarios and sentence support, Developing full scenarios and frames, Advanced full scenarios and analytical prompts. Pinyin toggle applies to visible cards and can be disabled.
- Editable scene notes, six required student-written reflections, vocabulary collection, source-linked evidence, and five-category fishbone notes (finding, explanation, event, source, evidence/question type).
- Three-column character-profile comparison across or within eras. Research profiles are distinguished from lived game experiences; this is not yet comparison of multiple fully playable characters.
- TXT export, browser print/PDF, validated JSON backup/import, pause/resume and local archives.

The 20–25 minute target includes partner discussion and writing. It has not been classroom-timed; fast clicking takes less time. Time and distances are compressed. The oasis is an unnamed imagined district, not a claimed archaeological location.

## Teacher review gate

This is a **local development preview for teacher playtesting, not an approved classroom release**. Every factual content record has `sourceIds` and `teacherReviewStatus: 'pending'`. Source pages were checked on 2026-12-02; that is not human teacher approval. Do not change review fields to approved without review.

The in-game teacher page explains the limits. Fictional names, families, dialogue, decisions and numerical effects are labeled. Source summaries support background only; they cannot authenticate a fictional conversation. Original SVGs are schematic, not reconstructions. No historical quotations or simulated market prices are used.

Before classroom release, a teacher should review the historical claims, chronology, translation/pinyin, age suitability and duration. Western profiles and map extensions need additional museum/university/institutional sources. The broader supplied plan is implemented in phases: the remaining stories are deliberately not generated before first-story playtesting.

Checked references:

- UNESCO: https://whc.unesco.org/en/list/1442/ — networks, relay trade, landscapes, water and exchange.
- UNESCO: https://whc.unesco.org/en/list/1675/ — Sogdian merchants and 5th–8th century flourishing.
- UNESCO: https://whc.unesco.org/en/list/1561/ — Song–Yuan Quanzhou’s production/transport/marketing and maritime networks.

## Saving and transfer

Storage key: **`silk-road-lives.v1`**, independent from Silk Road Adventure. Writing saves on input; a resolved choice survives reload. Save values are replayed from valid choices, so imports cannot invent impossible branches or numerical scores. Invalid imports do not overwrite the current record. A blocked/full store shows a persistent footer warning; play and exports continue.

LocalStorage belongs to a browser profile and origin. Another browser, file path, HTTP origin, device or private window may have a different save. Export **JSON** for a restorable full backup, including archives. TXT is a readable journal, not an import format. Moving from file to localhost does not automatically transfer progress. File-origin storage varies by browser.

Beginning a new journey retains the previous record in a local archive (up to the most recent 20; export important records). Reset requires a second in-app confirmation and clears only this game’s key. Imported JSON (file or pasted text) is previewed before replacing current records. Earlier story archives are readable; full backup preserves them. Cross-device auto-sync and accounts do not exist.

## Edit, build and test

Content is in `content/`: eras, characters, events, vocabulary, sources, learning and network. Logic is in `core.js`; UI is in `app.js`; styles and print layout are in `styles.css`. Do not edit the generated portable HTML as the source of truth.

```sh
python3 build_assets.py        # only if artwork source changes
python3 build_standalone.py
node --test tests/*.test.cjs
```

Python’s standard library and Node’s built-in test runner are sufficient. Tests exhaustively explore every reachable choice path and round-trip saves at each story/consequence/complete phase, reject invalid branches, enforce era/source references and validate explicitly authored translations/pinyin. They do not assess a teacher’s historical approval or a student’s reasoning.

See `docs/ARCHITECTURE.md` and `docs/QA.md` for phase boundaries, verification and remaining work.

## GitHub Pages preparation

This project has its own public repository: https://github.com/edtechtian/silk-road-lives . The first-playable development preview is prepared for https://edtechtian.github.io/silk-road-lives/ . Publishing the preview does not constitute teacher approval for classroom use. **Do not deploy to or modify silk-road-adventure.** GitHub Pages uses Deploy from branch → main → root folder. The entrypoint is `index.html`; `.nojekyll` disables Jekyll processing. All asset references are relative, suitable for `/silk-road-lives/`.

Do not publish local student backups or classroom writing. Suggested student outcome: use their own five-factor notes, sources and comparison to build “我在丝绸之路上的一天 / A Day in My Life on the Silk Roads”; this prototype exports the journal, not an automatically authored PPT.
