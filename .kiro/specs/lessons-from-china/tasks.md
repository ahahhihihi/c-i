# Implementation Plan: Lessons from China

## Overview

A mechanical, paste-ready content rebuild. The design document contains the final copy for every surface in blocks C-01…C-33 and decisions D1…D9; implementation is transcribing those blocks into the named files, then gating on the content checker, the audio pipeline, and the build. Platform code (mechanics, wallet, claw odds, geometry, exported names, wing ids, answer ids) does not change. Implementation language is TypeScript, matching the repository and the design's code blocks.

## Tasks

- [x] 1. Rewrite `src/data/dialogues.ts` with the 22 new answers
  - Replace every question, answer, and takeaway with the final copy from design blocks C-10 (Chen Wei), C-11 (Xiao Mei), C-12 (Zhang Ming), C-13 (Mr. Zhou), C-14 (Alex), C-15 (Yuki), C-16 (Manager Liu), C-17 (Developer Zhang).
  - Preserve all 22 Answer_Ids (`alex-1…3`, `chen-wei-1…3`, `dev-zhang-1…3`, `manager-liu-1…3`, `mr-zhou-1…2`, `xiao-mei-1…3`, `yuki-1…3`, `zhang-ming-1…2`), the per-NPC answer counts (3,3,2,2,3,3,3,3), NPC order, roles, and the exports `Answer`, `NPCData`, `NPCS`, `answer()`, `speakerOf()`.
  - Drop the optional `codes` field from every answer (research scaffolding; it renders as UI tags).
  - Numbers are spelled as words in speech and come only from Fieldwork_Figures (D7). No answer, question, or takeaway states a lesson name or label.
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 3.1, 3.5, 4.1_

- [x] 2. Rewrite `src/data/museum.ts` content
  - Replace `ENTRANCE` with C-01 (title, kicker, thesis, teaser in walking order L1/L3/L2, how).
  - Replace `tag`/`word`/`headline` of the three themed wings and backstage with C-02; ids (`skill`/`time`/`speed`/`backstage`), x-ranges, accents, colors, venues, pairs unchanged (D1, D3); `entrance` and `exit` entries untouched.
  - Replace the three `VENUES` cards with C-03 (kickers, descriptions, fourth stat row; `venueCard` structure unchanged; old "5 to 25 minutes"/"15 to 30 seconds" stats replaced by whitelisted figures).
  - Replace exhibit bodies: `BUY_A_WIN` with C-04 (Lesson 1 reframe, constant name and `.compare` structure kept per D5), `PRICE_OF_A_MINUTE` with C-05 (Lesson 3 reframe per D5), `LICENSE_WALL` with C-06, `TOKEN_TRAY` with C-07 (quote is an exact substring of the rewritten `manager-liu-3` answer from C-16).
  - Replace `DESIGN_NOTES` with C-08 and `CONCLUSION` with C-09 (exactly 4 points: PLAYERS, PRICE, OWN IT, THE DOOR; THE DOOR text contains `Steam Global`). `REAL_SPEND` stays byte-identical (D8).
  - Replace `NPC_PLACES` with the C-33 coordinates: `chen-wei` moves to `time` (1700, 400), `manager-liu` moves to `speed` (2605, 402); the other six are unchanged (D4).
  - Keep every exported name and the `Wing` interface stable (Req 6.4, D1).
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.7, 4.1, 4.2, 5.1, 6.4_

- [x] 3. Scene and UI string updates
  - [ ] 3.1 Update `src/scenes/BattleScene.ts` intro card and debrief
    - Replace `INTRO.realWorld` and `INTRO.pitch` with the Battle Arena card from C-18 (`number`, `genre`, `title`, `controls`, `goal`, `accent` unchanged).
    - Replace the debrief `felt`/`finding` blocks with C-19 (around line 1260). Quote lookups stay `answer('alex-2')` (win) and `answer('alex-3')` (lose); `who` line unchanged; live constants `SKIN_PRICE`/`SKIN_PCT` stay (Req 4.3, D7).
    - _Requirements: 2.1, 2.5, 3.1, 4.2, 4.3_
  - [ ] 3.2 Update `src/scenes/RealmScene.ts` intro card and debrief
    - Replace `INTRO.realWorld` and `INTRO.pitch` with the Lost Realm card from C-18.
    - Replace `finding().point` and the early-exit and win `felt` strings with C-20. Quote lookup stays `yuki-3`; `who` stays `${yuki.name} · ${yuki.role}`.
    - _Requirements: 2.1, 2.5, 3.1, 4.2, 4.3_
  - [ ] 3.3 Update `src/scenes/FrontierScene.ts` intro card and debrief
    - Replace `INTRO.realWorld` and `INTRO.pitch` with the Frontier card from C-18.
    - Replace the debrief `felt`/`finding` blocks with C-30 (around line 978). Quote lookups stay `mr-zhou-2` (alliance pack), `xiao-mei-2` (3+ purchases), `mr-zhou-1` (otherwise); `zhou` who-line uppercased per C-30; `ALLY_PRICE` stays.
    - _Requirements: 2.1, 2.5, 3.1, 4.2, 4.3_
  - [ ] 3.4 Update `src/scenes/ClawScene.ts` summary modal
    - Replace kicker `'WING C · THE CLAW'` with `'LESSON 2 · THE CLAW'` in `showSummary` and in the `setLocation` call in `create()`; replace the point line and keep everything else per C-31 (around line 707). Quotes stay `xiao-mei-1`, `xiao-mei-2`, `manager-liu-2`; titles, `felt`, `miss`, footnote, technician labels unchanged.
    - _Requirements: 2.1, 2.5, 4.2, 4.3_
  - [ ] 3.5 Update `src/scenes/ArcadeScene.ts` station copy, signage, and layout
    - Station edits: buy-a-win wall label and exhibit call per C-21 (station id `buy-a-win` unchanged); marble-pusher wall label and exhibit call per C-22; license wall exhibit call per C-23; token tray exhibit call per C-24; conclusion wall title, four wall rows, station verb/name, and modal kicker/title per C-25; receipt framing strings per C-26 (r-head, the two section headers, both Zhou notes, action label; wallet logic, per-minute math, `REAL_SPEND`, barcode, `YOUR VISIT` untouched); entrance map exhibit kicker per C-27 (drops "8 PEOPLE", Req 3.4); goodbye modal per C-28.
    - Layout adjustments per D6: wall-word font size length-aware (`w.word.length > 14 ? 30 : 44`) in `buildWingSigns`; entrance teaser x-positions `cx - 230 + i * 230` in `buildEntrance`; minimap segment labels use `w.tag` always in `buildHud`; facade exhibit kicker template drops the word and the location bar becomes `` `${wing.tag} · ${wing.venue.name.toUpperCase()}` ``.
    - No logic changes; guide id mapping (`guide-${wing.id}`) untouched (D1, D9).
    - _Requirements: 2.1, 2.2, 2.4, 2.6, 3.4, 5.2, 7.3_
  - [ ] 3.6 Update `src/ui/modals.ts` and `index.html`
    - Replace the shared debrief evidence header with C-32 (`<h4>What the people I met told me</h4>`, was `What I found in my research`).
    - Replace the `<title>` in `index.html` with C-29 (`Lessons from China · Games in China`).
    - _Requirements: 2.1, 3.1, 3.4_

- [x] 4. Create and run the content checker
  - [ ] 4.1 Create `tools/check-content.mjs` encoding the 10 correctness properties as finite checks
    - Node script using esbuild to load the two data files, the same way `tools/export-lines.mjs` does; prints each failing property with the offending string/id and exits non-zero.
    - Embed the 22 pre-rebuild answer texts from git `HEAD` of `src/data/dialogues.ts` as the rewrite snapshot (Property 4 input).
    - **Property 1: Figure whitelist conformance** — every digit group in `dialogues.ts`/`museum.ts` string literals (HTML tags and `style="..."` stripped, comma-grouped forms normalized) is in the whitelist 1, 2, 5, 6, 9, 10, 12, 15, 18, 20, 21, 30, 40, 45, 50, 54, 60, 67, 75, 100, 105, 200, 648, 8000, 15000, 30000, 100000. **Validates: Requirements 1.4, 4.1, 4.4**
    - **Property 2: Answer id stability** — exactly the 22 expected ids exist, and per-NPC counts are (3,3,2,2,3,3,3,3) in NPCS order. **Validates: Requirements 1.1, 1.5, 6.1**
    - **Property 3: Takeaway presence** — all 22 takeaways defined, non-empty, and different from pre-rebuild. **Validates: Requirements 1.6**
    - **Property 4: Rewrite completeness** — all 22 answer texts differ from the embedded pre-rebuild texts. **Validates: Requirements 1.2**
    - **Property 5: No lesson labels inside answers** — no question/answer/takeaway contains `GO WHERE THE PLAYERS ARE`, `NAME YOUR PRICE`, `LET THEM OWN SOMETHING`, `LESSON 1/2/3`. **Validates: Requirements 1.8**
    - **Property 6: No banned patterns in visible strings** — dash check (`—`, `–`) on whole files; case-insensitive word checks (`delve`, `leverage`, `landscape`, `robust`, `pivotal`, `foster`, `tapestry`, `game-changer`, `deep dive`, `let that sink in`, `here's the thing`, `it's not`, `it isn't`, `semi-structured`, `my research`, `research process`, `methodology`, `interview count`, `western`, `the west`) and placeholders (`TODO`, `FIXME`, `lorem`, `placeholder`, `XXX`) on string literals of `src/data/*.ts`, `src/scenes/**/*.ts`, `src/ui/*.ts`, `index.html`. **Validates: Requirements 3.2, 3.3, 3.4, 7.3**
    - **Property 7: Lesson labeling and conclusion shape** — wing tag/word pairs match C-02 exactly; `CONCLUSION.points` has 4 entries with words PLAYERS, PRICE, OWN IT, THE DOOR and the DOOR text contains `Steam Global`; `LICENSE_WALL` contains the 12- and 18-month figures and `Steam`; `ENTRANCE.teaser` carries the three lesson lines in walking order. **Validates: Requirements 2.2, 2.3, 2.4, 2.7**
    - **Property 8: Quote traceability** — scene debrief quote ids belong to each mini-game's evidence set (Battle: `alex-*`; Realm: `yuki-*`; Frontier: `mr-zhou-*`, `xiao-mei-*`; Claw: `xiao-mei-*`, `manager-liu-*`); the `TOKEN_TRAY` quote paragraph is an exact substring of `answer('manager-liu-3').a`. **Validates: Requirements 2.5, 4.2**
    - **Property 9: Platform stability** — wing id set/order and x-ranges unchanged; `VENUES` keys are `skill`/`time`/`speed`; guide id mapping defined for every wing; ArcadeScene station id set unchanged; mechanic constants unchanged (`SKIN_PRICE` 88, `PAYOUT` 18, `PRICE` 6, `TRIES_PER_PAY` 2, `ALLY_PRICE` 648); `src/wallet.ts` unmodified; `REAL_SPEND` keeps its 5 rows with original figures. **Validates: Requirements 2.6, 4.3, 5.1, 5.2, 6.4**
    - **Property 10: Pipeline coverage** — after the pipeline runs: `tools/lines.json` has exactly one entry per Answer_Id, `audio/<id>.mp3` exists and is non-empty for all 22 ids, and `audio/notebooklm/source.md` contains every answer text, every non-empty wing headline, and every conclusion point text. **Validates: Requirements 6.1, 6.2, 6.3, 6.5**
    - Tag each check in comments: `Feature: lessons-from-china, Property N: <title>`.
    - _Requirements: 1.1–1.8, 2.2–2.7, 3.2–3.4, 4.1–4.4, 5.1, 5.2, 6.1, 6.4, 6.5, 7.3_
  - [ ] 4.2 Run `node tools/check-content.mjs` and fix content until Properties 1–9 pass
    - Property 10's file checks require the audio pipeline, so they are expected to report missing clips until task 6 completes; everything else must be green before the checkpoint.
    - _Requirements: 1.1–1.8, 2.2–2.7, 3.2–3.4, 4.1–4.4, 5.1, 5.2, 7.3_

- [x] 5. Checkpoint — content gate
  - Run `node tools/check-content.mjs` (Properties 1–9 green) and `npm run build` (exit 0, Req 5.4). Ensure all tests pass, ask the user if questions arise.

- [x] 6. Regenerate audio and audio-guide artifacts
  - [ ] 6.1 Update hardcoded strings in `tools/export-notebooklm.mjs`
    - Apply the "Tools content changes" section of the design: document title `# Lessons from China`; new intro paragraphs built from `ENTRANCE.thesis`; exhibit headings `Why does everyone play the same game?` (skill), `What do you get to keep?` (time), `Waiting for a license` and `Fifty tokens in a tray` (backstage); conclusion heading `## What I'd take back`; spend heading `## What the people I met actually spend`. Structure, wing-id conditionals, and the `byWing` grouping (which reads `NPC_PLACES`) unchanged.
    - _Requirements: 6.3, 6.4_
  - [ ] 6.2 Run `node tools/export-lines.mjs`
    - Verify `tools/lines.json` has exactly 22 lines, one per Answer_Id (Property 10 input).
    - _Requirements: 6.1_
  - [ ] 6.3 Regenerate all 22 voice clips
    - Run `HF_HUB_DISABLE_IMPLICIT_TOKEN=1 ~/.cache/tts/venv/bin/python tools/make-voices.py --force` (Kokoro venv confirmed at `~/.cache/tts/venv`; `--force` is required so every clip matches the new text). No code change to `make-voices.py`; the `SAY` map already covers the tricky tokens (`Kings?`, `2 AM`, `HoYoverse`, `NetEase`, `Sanwa`).
    - Verify `audio/<Answer_Id>.mp3` exists and is non-empty for all 22 ids.
    - _Requirements: 6.2, 6.5_
  - [ ] 6.4 Run `node tools/export-notebooklm.mjs`
    - Regenerates `audio/notebooklm/source.md` from the rewritten data; a syntax error in the data files fails here first. Verify `source.md` contains all 22 answers, every wing headline, and every conclusion point (checker Property 10).
    - _Requirements: 6.3_
  - [ ] 6.5 Update `audio/notebooklm/HOW-TO.md` prompts
    - Replace the focus text of all seven prompts (`guide-intro`, `guide-skill`, `guide-time`, `guide-speed`, `guide-backstage`, `guide-outro`, `guide`) with the design's "Tools content changes" prompt texts. Keep the setup section, the shared style-rules paragraph in every prompt, and all file names unchanged (D9).
    - _Requirements: 2.2, 2.3, 2.4, 6.3_
  - [ ] 6.6 Re-run `node tools/check-content.mjs`
    - All 10 properties, including Property 10 pipeline coverage, must now pass.
    - _Requirements: 6.1, 6.2, 6.3, 6.5_
  - [ ]* 6.7 Audio spot check
    - Play 3–4 regenerated clips (one per voice family) and confirm Kokoro handled the spelled-out numbers ("six-hundred-forty-eight", "seventy-five percent") acceptably; adjust the `SAY` map in `tools/make-voices.py` and re-run 6.3 for affected ids if not.
    - _Requirements: 6.2_

- [x] 7. Voice and tone grep pass
  - Run the banned-pattern checklist over `src/`, `index.html`, and `audio/*.md` (including `audio/notebooklm/*.md`): em dash `—`, en dash `–`, `delve`, `leverage`, `landscape`, `robust`, `pivotal`, `foster`, `journey`, `immersive`, `frictionless`, `it's not`, `it isn't`, `let that sink`, `here's the thing`, `deep dive`, `semi-structured`, `my research`, `methodology`, `interview count`, `western`, `the west`, West-vs-China framing, `TODO`, `lorem`, `placeholder`.
  - Fix any hit in a visitor-visible string and re-run `node tools/check-content.mjs` after each fix. Expected end state: zero hits in string literals.
  - Read all 22 answers once for tone: distinct voice per interviewee, each question matches its answer (Req 3.5), no dramatic one-word sentences.
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 7.2_

- [x] 8. Build and visual smoke check
  - [x] 8.1 Run `npm run build`
    - Must exit 0 (tsc + vite). Catches malformed string edits such as unescaped apostrophes.
    - _Requirements: 5.4_
  - [x] 8.2 Screenshot the key screens with the headless harness
    - Serve the built site and use the harness at `~/.cache/shot/shot.mjs` (confirmed present; check its usage header) to capture: the entrance wall, each of the three wing signs, one interview NPC modal, one exhibit, the conclusion wall, and the receipt.
    - Verify against the D6 expectations: long wall words fit inside their wings, teaser lines don't overlap, minimap shows `LESSON 1/3/2` tags, location bar and facade kickers fit, conclusion rows fit their frame, receipt prints, and the moved NPC name tags show the new wing colors (Chen Wei violet, Manager Liu pink).
    - Confirm no placeholder strings and no visibly broken layout (Req 7.3).
    - _Requirements: 2.2, 5.1, 7.3_
  - [x]* 8.3 Visual polish beyond copy
    - Fix only layout regressions revealed by the screenshots (font sizing, spacing, overlap). No new components, no copy changes beyond what the checker allows; re-run checker and build after any fix.
    - _Requirements: 7.3_

- [x] 9. Final checkpoint and change report
  - Run the full gate one last time: `node tools/check-content.mjs` (10/10 green) and `npm run build` (exit 0). Ensure all tests pass, ask the user if questions arise.
  - Report what changed: the 22 answers and takeaways, the museum content blocks C-01…C-09, NPC moves per C-33, scene and UI strings per C-18…C-32, the new `tools/check-content.mjs`, regenerated audio artifacts (22 clips, `source.md`, HOW-TO prompts), and the results of the grep pass and screenshot sweep.
  - _Requirements: all_

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP.
- Design blocks C-01…C-33 in `.kiro/specs/lessons-from-china/design.md` are final paste-ready copy; tasks are transcription, not drafting. Decisions D1–D9 explain why ids, names, accents, file names, and `REAL_SPEND` stay fixed.
- The checker (`tools/check-content.mjs`) is the gate after every content edit: run it after tasks 1–3, again in task 4, after the audio pipeline in task 6, and after any fix in tasks 7–8.
- `npm run build` after each task batch (Req 5.4); there is no test runner in this repo and none is added — verification is checker + build + screenshots.
- Regeneration order matters: data rewrite → `export-lines.mjs` → `make-voices.py --force` → `export-notebooklm.mjs` → checker → build.
- The cold-reader test (Req 7.1, 7.2) is a human acceptance test with a reader outside this task list; it is not a coding task and is intentionally not listed.
- Long-running commands (`make-voices.py --force`, any dev server for screenshots) should be run as single foreground commands with adequate timeout, never as watch processes.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1", "2"] },
    { "id": 1, "tasks": ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6"] },
    { "id": 2, "tasks": ["4.1"] },
    { "id": 3, "tasks": ["4.2"] },
    { "id": 4, "tasks": ["5"] },
    { "id": 5, "tasks": ["6.1"] },
    { "id": 6, "tasks": ["6.2"] },
    { "id": 7, "tasks": ["6.3"] },
    { "id": 8, "tasks": ["6.4", "6.5"] },
    { "id": 9, "tasks": ["6.6", "6.7"] },
    { "id": 10, "tasks": ["7"] },
    { "id": 11, "tasks": ["8.1"] },
    { "id": 12, "tasks": ["8.2", "8.3"] },
    { "id": 13, "tasks": ["9"] }
  ]
}
```
