# Requirements Document

## Introduction

"Lessons from China" is a clean-slate content rebuild of the existing interactive museum website about China's game industry. The platform is a Phaser/TypeScript/Vite walk-through neon arcade: a long hall with three themed Wings plus a Backstage and an exit, 8 interview NPCs with per-answer voice audio, three playable Mini_Games, a rigged Claw_Machine, data exhibits, a spending Wallet, a Conclusion_Wall, and a Receipt comparing the visitor's simulated spend to real fieldwork figures. The platform stays. Every visible string is rewritten.

The current content reads like student documentation of the author's research process. The rebuild reframes the whole visit around three Lessons the author brought back, told in first person as an industry insider. The audience is game developers and future employers who care about insights and how to make money, not methodology.

- **Lesson 1 — Go where the players already are** (working title). Evidence: Alex (Honor of Kings player), Developer Zhang (indie developer), and the token-tray moment (the arcade's best advert was a sound; pull is built-in, not bought). Cabinet: Battle Arena.
- **Lesson 2 — Name your price, then keep it** (working title). Evidence: Xiao Mei (claw machines, QR pay), Mr. Zhou (SLG whale), Manager Liu (payout settings). Playable proof: the Claw_Machine and Frontier.
- **Lesson 3 — Let players own something that lasts** (working title). Evidence: Yuki (RPG player), Zhang Ming (parent), Chen Wei (fighting-game player). Cabinet: Lost Realm.

The Backstage becomes "the rules and the door": the license wall (the 18-month ISBN wait) and the practical kicker for external developers — Chinese players can be reached via Steam Global without a license. The exit conclusion becomes "What I'd take back": the three Lessons plus the Steam door. Lesson titles in this document are working titles; final wording is a design decision.

## Glossary

- **Museum_Site**: the existing Phaser/TypeScript/Vite interactive museum at the repository root.
- **Content_Data**: the content files `src/data/dialogues.ts` (interviews) and `src/data/museum.ts` (wings, exhibits, conclusion), plus visitor-visible strings defined in the scene files (`src/scenes/*.ts`).
- **Interview_Answer**: one answer object in `src/data/dialogues.ts` with an id, a question, an answer text, and a takeaway line. There are 22 Interview_Answers across 8 interviewees.
- **Answer_Id**: the stable id of an Interview_Answer (for example `alex-2`). The Answer_Id is also the file name of that answer's audio clip.
- **Lesson**: one of the three takeaways listed in the Introduction.
- **Fieldwork_Figures**: the set of numbers present in `src/data/dialogues.ts` and `src/data/museum.ts` before the rebuild: ¥50–60, ¥67, ¥100, ¥15, ¥20 for 200 marbles lasting 45 minutes, ¥648, ¥15,000–30,000 per month, ¥100,000, 1-in-18, 18 months versus 12 months, 75%, 40%, ¥8,000, +10 attack, about 50% win rate, 6 weeks per character, and the exhibit values derived from these figures (≈¥54, ≈¥67, and ≈¥105 average spends, ¥30 monthly pass, ¥6 for two tries, 200 alliance members).
- **Wing**: one of the three themed hall sections, each pairing a real venue with a Mini_Game cabinet.
- **Backstage**: the hall section after the third Wing, covering arcade operations and the game license.
- **Mini_Game**: one of the three playable cabinets: Battle Arena (MOBA lane), Lost Realm (RPG), Frontier (SLG settlement).
- **Intro_Card**: the modal shown before a Mini_Game starts.
- **Debrief**: the modal shown after a Mini_Game or Claw_Machine run ends, including its "so what" line.
- **Claw_Machine**: the playable rigged claw machine with technician view.
- **Wallet**: the simulated-spending tracker that records purchases across the visit.
- **Receipt**: the exit exhibit comparing the visitor's simulated spend to the Fieldwork_Figures.
- **Conclusion_Wall**: the exit exhibit presenting the author's takeaways.
- **Voice_Pipeline**: `tools/export-lines.mjs` (writes `tools/lines.json` from Content_Data) and `tools/make-voices.py` (writes `audio/<Answer_Id>.mp3`).
- **NotebookLM_Export**: `tools/export-notebooklm.mjs`, which writes `audio/notebooklm/source.md` from Content_Data for the audio guide.

## Requirements

### Requirement 1: Rewrite all 22 interview answers

**User Story:** As a game developer visiting the site, I want every interview answer to read like a real person said it out loud, so that I trust the evidence behind the Lessons.

#### Acceptance Criteria

1. THE Content_Data SHALL contain 22 rewritten Interview_Answers across the 8 existing interviewees, keeping the existing per-interviewee answer counts.
2. WHEN the rebuild is complete, every Interview_Answer text SHALL differ from the pre-rebuild text.
3. THE Content_Data SHALL write every Interview_Answer as first-person speech by the named interviewee, with a distinct speaking voice per interviewee.
4. WHEN an Interview_Answer contains a number, THE Content_Data SHALL use only Fieldwork_Figures.
5. THE Content_Data SHALL preserve every existing Answer_Id, so that each Answer_Id continues to name one audio clip file.
6. WHERE an Interview_Answer has a takeaway line, THE Content_Data SHALL rewrite the takeaway line to state what the rewritten Interview_Answer shows.
7. THE Content_Data SHALL give each Lesson answers from that Lesson's evidence interviewees: Lesson 1 from Alex and Developer Zhang, Lesson 2 from Xiao Mei, Mr. Zhou, and Manager Liu, Lesson 3 from Yuki, Zhang Ming, and Chen Wei.
8. THE Interview_Answers SHALL NOT state a Lesson name or Lesson label.

### Requirement 2: Rewrite every other visible string

**User Story:** As a visitor walking the hall, I want every sign, exhibit, card, and wall to carry the three Lessons, so that the whole museum argues one thing.

#### Acceptance Criteria

1. THE Museum_Site SHALL replace the text of the entrance title, kicker, and thesis; the Wing tags, wall words, and headlines; the venue cards; the data exhibits; the Backstage exhibits; the game-made-from notes; the Conclusion_Wall; the Receipt framing; the Intro_Cards; and the Debrief "so what" lines.
2. THE Museum_Site SHALL label each themed Wing with that Wing's Lesson.
3. THE Museum_Site SHALL present the Backstage as the rules of the market and the door out: the 18-month ISBN license wait, the disclosed claw-machine payout odds, and the Steam Global path that requires no Chinese license, including Developer Zhang's figure that more than 75% of Developer Zhang's players are in China.
4. THE Conclusion_Wall SHALL present the three Lessons and the Steam Global path as what the author would take back.
5. WHEN a visitor finishes a Mini_Game, THE Debrief SHALL show a quote from that Mini_Game's evidence interviewee and a line connecting the played mechanic to the Lesson's evidence.
6. WHEN a visitor prints the Receipt, THE Receipt SHALL compare the visitor's simulated spend to the fieldwork spend list, framed in the author's first-person voice.
7. WHEN a visitor opens the entrance, THE entrance text SHALL present the visit as three Lessons the author brought back, told in first person.

### Requirement 3: Voice and tone law

**User Story:** As a reader, I want every sentence to sound like the author wrote it himself over a beer, so that nothing on screen reads as AI-written.

#### Acceptance Criteria

1. THE Content_Data and scene UI strings SHALL be written in first person singular, with plain everyday words, contractions, and short sentences.
2. THE Content_Data and scene UI strings SHALL NOT contain AI-tell constructions or buzzwords, including "delve", "leverage", "landscape", "it's not X, it's Y" constructions, and dramatic one-word sentences.
3. THE Content_Data and scene UI strings SHALL NOT frame any content as a contrast between Western and Chinese game industries.
4. THE Content_Data and scene UI strings SHALL NOT present the author's research process as content, including interview counts, study-design terms such as "semi-structured", or research framing such as the current entrance kicker "MY RESEARCH ON GAMES IN CHINA".
5. WHEN an interview question is displayed, THE question text SHALL match the rewritten Interview_Answer in tone and content.

### Requirement 4: Facts integrity

**User Story:** As the fellowship director, I want every number and every quote-like claim to trace to the author's fieldwork, so that nothing is invented.

#### Acceptance Criteria

1. WHEN a visible string contains a numeric figure, THE figure SHALL be a Fieldwork_Figure or a value derived only from Fieldwork_Figures.
2. WHEN a quote is attributed to an interviewee, THE quote text SHALL come from that interviewee's Interview_Answers in the Content_Data.
3. THE Museum_Site SHALL NOT change Mini_Game mechanics, Claw_Machine odds behavior, or Wallet accounting; only Intro_Card, Debrief, and exhibit text may change.
4. IF a claim would require a figure that is not a Fieldwork_Figure, THEN THE Content_Data SHALL omit the claim.

### Requirement 5: Platform stability

**User Story:** As the site maintainer, I want the rebuild to change text rather than the platform, so that everything that works today keeps working.

#### Acceptance Criteria

1. THE Museum_Site SHALL keep the existing hall structure: entrance, three themed Wings, Backstage, and exit.
2. THE Museum_Site SHALL keep all existing interactive stations functional: 8 interview NPCs, 3 Mini_Game cabinets, the Claw_Machine, the data exhibits, the Conclusion_Wall, and the Receipt kiosk.
3. THE Museum_Site SHALL keep the Wallet recording simulated spend across the visit and feeding the Receipt.
4. WHEN the rebuild is complete, THE Museum_Site SHALL build without errors.

### Requirement 6: Content pipelines keep working

**User Story:** As the author, I want to regenerate voice clips and the audio-guide source from the rewritten data, so that audio and text stay in sync.

#### Acceptance Criteria

1. WHEN `tools/export-lines.mjs` runs, THE Voice_Pipeline SHALL write exactly one line per Interview_Answer to `tools/lines.json`, each line keyed by Answer_Id.
2. WHEN an Interview_Answer changes, THE Voice_Pipeline SHALL regenerate the audio clip for that Answer_Id via `tools/make-voices.py`.
3. WHEN `tools/export-notebooklm.mjs` runs, THE NotebookLM_Export SHALL write `audio/notebooklm/source.md` containing every Interview_Answer, every Wing headline, and every Conclusion_Wall point.
4. IF the rebuild changes Content_Data structure such as Wing identifiers or exported names, THEN THE Museum_Site SHALL update dependent tools and audio-clip lookups to match.
5. WHEN the rebuild is complete, every Interview_Answer SHALL have a corresponding audio clip file named by that answer's Answer_Id.

### Requirement 7: Cold-reader acceptance test

**User Story:** As the fellowship director, I want a reader who never met the author to leave with the three Lessons, so that the piece works for its real audience.

#### Acceptance Criteria

1. WHEN a game developer who has never met the author spends about 10 minutes in the Museum_Site, THE developer SHALL be able to state the three Lessons and one reason each Lesson matters to someone making games outside China.
2. WHEN a reviewer reads the Museum_Site's visible text, THE reviewer SHALL find no string that reads as AI-written.
3. THE Museum_Site SHALL display no placeholder strings and no visibly broken layout after the rebuild.
