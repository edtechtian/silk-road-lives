# Verification · first playable milestone

## Automated checks

Run `python3 build_standalone.py` then `node --test tests/*.test.cjs`.

15 checks pass. The exhaustive rules check enumerates **567 reachable complete paths** and validates saves at story, consequence, reflection and completion stages. Coverage includes character/era compatibility; unavailable and repeated choices; conditional partner access; bounded narrative indicators; own-writing completion gates; malformed saves; reconstruction of status from decisions; archives; notes and vocabulary before character selection; storage failures; source/era/event references; authored pinyin and translations; incomplete-character gates; asset availability; JavaScript parsing; and portable-bundle boot using embedded scripts and images with no network APIs.

## Browser walkthrough

Tested in the Codex in-app browser (Chromium), against the local preview:

- Welcome → Tang → fictional merchant profile → all six scenes → six own-written reflections → completed editable journal.
- Route taken: A, C, B, C, A, B. Scene 3 partnership opened scene 4’s conditional choice. Scene 2 supplies were recalled in scene 5; the community decision was recalled in scene 6.
- Merchant vocabulary opened explicit pinyin, English and Japanese; collection worked. Scene writing survived reload at the resolved-consequence stage with indicators intact.
- Added a fishbone note with finding, explanation, event and source; verified it in the notebook. These are student notes, not automatic historical verification.
- Empty final reflections prevented completion; six written responses enabled completion. The journal retained the scenario notes and responses.
- TXT and JSON download events completed. The downloaded TXT was UTF-8 with authored responses and source URLs. JSON contained six choices, a completed state and the fishbone note.
- Invalid pasted JSON displayed a warning and preserved the current record. A valid pasted complete backup displayed a six-choice preview and restored the story after explicit confirmation.
- The file-picker automation did not complete; file-input import has not been fully exercised in-browser. It shares the same validation/preview/confirmation code as the tested pasted-text entry.
- Starting again kept the completed record in an archive and allowed a fresh first scene.
- Han map omitted Venice, Baghdad and Constantinople; western character briefs stayed research-only. Selecting Yuan-context ceramics switched the visible map period to Yuan.
- Tang-only comparison retained its scope and restricted character lists after changing a person.
- English interface, Advanced mode and pinyin off persisted through reload. Word/sentence content and explicit support remain locally authored.
- No JavaScript errors were captured during the final walkthrough.

## Responsive checks

Desktop welcome and story screens were visually inspected. Tablet notebook was inspected at 820 × 1180 with document width equal to viewport width. Mobile welcome, network and story were inspected at 390 × 844. A small English navigation overflow was fixed and rechecked: document width = viewport width = 390. The 760px schematic map scrolls inside its 350px panel. Temporary viewport settings were reset.

## Offline and print limits

The generated portable file embeds all scripts, CSS and original SVG images and boots in a network-free JavaScript harness. There are no external fonts, fetch calls, APIs or runtime libraries. Normal browser gameplay was exercised through local HTTP. Direct `file://` navigation was blocked by the automation browser’s URL policy, so double-click/file-origin behavior was not directly browser-tested. The artifact is designed for that use; localStorage behavior on file origins varies by browser, as explained in README.

Print invokes the browser’s print flow and a dedicated A4 stylesheet containing the escaped journal export. TXT download was verified; a physical printer, PDF pagination and native print dialog were not visually verified. Safari, Firefox, real iPads, offline browser relaunch and assistive technology were not tested. No GitHub repository was created remotely and no site was deployed.

## Content and classroom limits

This remains a teacher-playtesting preview. Source checks do not equal teacher approval. All source-linked claims have `teacherReviewStatus: 'pending'`; western and Mediterranean details need specialist evidence. There is one playable story, not a full release of every period or character. Other lives and glass/spice object paths are research briefs. The 20–25 minute lesson target requires discussion and reflection and has not been classroom-timed. Next: teacher/student playtest, revise this story, then develop Kucha/Dunhuang and source additional Han/Yuan/western stories.
