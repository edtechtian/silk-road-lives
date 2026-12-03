# Silk Road Lives · 丝绸之路上的人

**v1.0 · Full content edition.** An independent Grade 6 PYP game about Perspective, Connection and Change. HTML, CSS and vanilla JavaScript; no framework, account, backend, external API or analytics.

Play: https://edtechtian.github.io/silk-road-lives/

Repository: https://github.com/edtechtian/silk-road-lives

## Play online or offline

Open the public link, or double-click **Silk Road Lives.html**. That single generated file includes every script, style and illustration. Gameplay needs no internet or server. Original source links require internet when opened. For a local preview, run `python3 -m http.server 8018 --bind 127.0.0.1` and visit `http://127.0.0.1:8018/`.

## Included

- **20 playable fictional lives, 82 scenes:** six Han, seven Tang and seven Yuan characters. Each era includes merchant, traveller, religious learner/traveller, artisan and community perspectives. Western lives include Roman and Byzantine merchants, a Venetian traveller-merchant and a European friar. All have four scenes except Aran’s preserved six-scene story.
- Distinct authored dilemmas and consequences, conditional partner choices and later callbacks. All **947 reachable complete paths** finish. Knowledge, Connections, Well-being and Influence are narrative indicators, not grades. No money score, leaderboard, timer or irreversible failure.
- Period-specific bidirectional schematic maps and relay-trade inquiry. Links are regional connections, not exact itineraries or a claim that one person crossed Eurasia. European network participation does not imply every person reached China.
- Four complete object traces: silk (Han/Tang corridor), glass (c.1st-century Red Sea–Indian Ocean context, ending in India), pepper (14th-century records) and ceramics (Yuan Quanzhou). These are possible teaching sequences, not proven biographies of shipments.
- Chinese/English interface, **30 vocabulary cards**, explicitly authored tone-marked pinyin and Japanese glosses. Story sentence cards have pinyin and English/Japanese. Beginner shows short scenes and English sentence support; Developing uses full scenes and writing frames; Advanced adds analytical prompts. Pinyin can be hidden.
- Editable scene notes, six own-written final reflections, vocabulary collection, evidence links and five-factor fishbone notes. Evidence notes require a source; research questions can retain uncertainty.
- Compare three character perspectives, or **two/three actual played records** across eras, with choices, scene writing and reflections. Incomplete records display progress. Starting another life archives the earlier record.
- TXT export, browser print/PDF, validated JSON backup/import, pause/resume and up to 20 archived lives. Twenty original schematic portraits plus caravan and harbour SVG landscapes.

Allow about 20–25 minutes per life with discussion and reflection. Classroom duration and reading load have not been measured. Staying local also contributes to exchange.

## Historical evidence and teacher review

Full content is playable, with factual records marked `teacherReviewStatus: 'pending'`. Checking a source page is not teacher approval. Names, families, dialogue, scenarios, choices and indicators are fictional. Sources support background or establish what an old text reports; they cannot authenticate a fictional conversation. Art is schematic, not costume or city reconstruction.

Nine sources include UNESCO descriptions of the Chang’an–Tianshan Corridor, Zarafshan–Karakum Corridor, Quanzhou and Mogao, and University of Washington-hosted texts concerning Xuanzang, Chinese accounts of Rome/Byzantium, the Periplus, Pegolotti and Marignolli. Records include scope, era compatibility, locator and check date. Old translations and travel narratives contain viewpoints, possible hearsay, errors and exaggeration; their claims are not accepted wholesale. See the in-game evidence page and `content/sources.js`.

Teachers should review chronology, claims, translations/pinyin, age suitability and duration before classroom use. Approval fields remain pending until human review occurs.

## Saving and compatibility

Storage key **`silk-road-lives.v1`** stays independent from Silk Road Adventure. Existing v0.1 Aran decisions, progress, writing, archives and object questions remain compatible. Imports replay valid choices to reconstruct indicators, flags and encounters; impossible branches are rejected before replacing current records. Writing is escaped when displayed.

Writing saves on input. Browser storage belongs to a profile and origin; export JSON for transfer across devices, browsers, local files and the public site. TXT is readable, not restorable. File-origin storage varies between browsers. If storage is blocked/full, the footer warns and play/export still work. Starting again retains the most recent 20 lives. Export important work before exceeding that limit. Reset and JSON replacement require an in-app confirmation. No automatic cross-device sync.

## Edit, build and validate

`content/` holds data. `events.js` preserves Aran’s six scenes; `stories.js` holds 19 other authored lives and shared structural helpers. Rules: `core.js`; UI: `app.js`; styling: `styles.css`. Edit sources and rebuild the portable file.

```sh
python3 build_assets.py
python3 build_standalone.py
node --test tests/*.test.cjs
```

Python standard library and Node’s built-in runner suffice. Eighteen tests cover all 947 paths, save phases, all-era archives, a previous-release regression fixture, invalid branches, storage errors, content/source/era consistency, translations/pinyin, artwork and network-free portable boot. They do not certify historical interpretation or learning outcomes. See `docs/ARCHITECTURE.md` and `docs/QA.md`.

GitHub Pages uses main/root and `.nojekyll`; references are relative. **Keep Silk Road Adventure’s repository, files and storage separate.** Do not publish student backups or writing. Students can use their journal, notes and comparison to make their own “A Day in My Life on the Silk Roads” presentation.
