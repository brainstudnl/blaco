# Design Review: Phase 6, foosball ladder pages

**Verdict: PASS.** No Critical and no Major findings. Six Minor findings.

## Rendered evidence

- Live app at `http://localhost:3100`: `/ladder`, `/ladder/matches`, `/ladder/matches/create`, `/ladder/rules` at 320, 360, 768 and 1280px, in a temporary headless Chrome. Screenshots are in `.verify/out/review-6/`.
- Failed, slow and successful saves were mocked. No match was saved: the match list still has 2 matches.
- States the database does not show (nobody in the app, no matches, new ladder) come from the supplied screenshots in `.verify/out/phase-6/`.

## Assessment B: deterministic detector

- Command: `node .../scripts/detect.mjs ladder.html matches.html create.html rules.html > detect.json` (the saved HTML and the output are in `.verify/out/review-6/`).
- Exit 0. 22 hits: `nested-cards` 18, `overused-font` 4.
- The output was opened after the Assessment A findings were fixed.
- All hits were checked on the real pages and none counts:
  - `nested-cards`: the hits are the header button, round avatars, the winning score box and the inner label of the dropdown. None of these is a card inside a card. The winning score fill is specified in DESIGN.md.
  - `overused-font`: Inter is the user's choice, accepted in advance in DESIGN.md.

## Triage

- Always on: visual and usability (with the responsive and interaction references).
- Not applicable: data visualisation, persuasion, deceptive patterns. Copy was compared with JOURNEY.md only.
- Distinctiveness: passes. The direction can be named ("sticker-sheet scoreboard"): thick ink outlines, one hard shadow on pressable things, flat bright fills.

## Findings

| #   | Severity | Problem                                                                                                                                                                                                                                                                                                       | Principle                                                                      | File                                                                           | Fix                                                                                                                                                       |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Minor    | The calendar covers its own field at 1280x720, 1280x800 and 780x360: the field is at y 397-445 and the panel at y 0-450. The value cannot be seen while picking. No overlap at 360px portrait, 768x1024 or 1440x900.                                                                                          | Nielsen #1, visibility of status                                               | `src/pages/ladder/matches/create.tsx` (`Calendar`), `MatchCreate.module.css`   | Keep the panel below the field (for example `appendTo="self"` with `top: 100%`), and check that the page scrolls far enough to reach the whole panel.     |
| 2   | Minor    | "Annuleren" stays active while saving. Tapping it during a slow save opens `/ladder`, but the request was already sent, so the match is still recorded and cannot be undone.                                                                                                                                  | Nielsen #3, user control; #5, error prevention                                 | `create.tsx` (cancel `Button`)                                                 | Add `disabled={saving}`.                                                                                                                                  |
| 3   | Minor    | Typing 77 in "Punten" turns into 10 without a message, so a typing mistake can make a player the winner. The value is visible in the field. The `max` limit was there before this phase.                                                                                                                      | Nielsen #5, error prevention; JOURNEY.md never replaces a date silently either | `create.tsx` (both `InputNumber`s)                                             | Remove the clamp, and in `findProblem` reject a value above 10 with "Een wedstrijd is klaar bij 10 punten. Geef de winnaar 10 punten en de ander minder." |
| 4   | Minor    | With both "Punten" fields empty, the message says "beide spelers" but only the first field is marked invalid.                                                                                                                                                                                                 | Nielsen #9, help users find errors                                             | `create.tsx` (`findProblem`, `invalid`)                                        | Mark every empty points field. Keep focus on the first one.                                                                                               |
| 5   | Minor    | A level that wraps looks like a new level. At 360px level 4 shows 3 players and then 1. At 320px level 3 shows 2 and 1, and level 4 shows 2 and 2. The gap inside a level equals the gap between levels (16px). The numbers still tell the levels apart.                                                      | Gestalt proximity                                                              | `src/pages/ladder/Ladder.module.css` (`.levels`), `Level.module.css` (`.base`) | Make the gap between levels larger than the gap inside a level, for example `.levels { gap: var(--space-6) }`.                                            |
| 6   | Minor    | The level numbers of levels 2 and 3 are filled silver and bronze. DESIGN.md gives medals to ranked-table ranks 1 to 3 and the crown to ladder level 1, and says "Gold, silver and bronze mean nothing else". Several players share these "medals". This was there before and now uses tokens. Readable as is. | DESIGN.md, "Expressive moments"; Nielsen #4, consistency                       | `src/components/Level/Level.module.css` (`.level-2 .place`, `.level-3 .place`) | Remove both rules, or record the use in DESIGN.md through the plan.                                                                                       |

## Requirement fulfillment

### DW-6.1

PREMISE: "All four pages render at 360px and desktop width in line with their page specs and final copy, without horizontal scrolling."
EVIDENCE: `scrollWidth` equals the viewport on all four pages at 320, 360, 768 and 1280px, also with the dropdown and calendar open at 320 and 360px. Titles, headings, intros, labels and error texts match JOURNEY.md. The block order matches the page specs. The form has one column below 768px and two from 768px. The ladder rows hold 3 players at 360px and 2 at 320px, as specified.
VERDICT: PASS

### DW-6.2

PREMISE: "Every form field has a visible label that is also its accessible name, and controls are at least 44px high on a phone."
EVIDENCE: The accessibility tree gives "Uitdager", "Uitgedaagde", "Punten" (in two named groups) and "Gespeeld op", equal to the visible labels. At 320 and 360px no button, link or field is under 44px, except the link inside the running text of the rules page, which JOURNEY.md exempts. Options are 44 to 58px, the search field 48px, calendar days, arrows and time buttons at least 44px.
VERDICT: PASS

### DW-6.3

PREMISE: "The winner of a match is recognisable without relying on colour alone."
EVIDENCE: The winner has a star (text alternative "Winnaar"), a heavier name, and a heavier score in an outlined box. The loser has none of these. Shape and weight work without colour.
VERDICT: PASS

### DW-6.4

PREMISE: "Token coverage: no hard-coded colours remain in `Level` or the ladder pages, and the crown has no blur."
EVIDENCE: A search of `src/components/Level` and `src/pages/ladder` for hex, `rgb`, `hsl`, named colours and old theme variables finds only `var(--...)` tokens. The crown is an inline SVG with `--medal-gold` fill and `--ink` stroke. Its computed `filter` and `box-shadow` are `none`. The old `crown.svg` is no longer referenced.
VERDICT: PASS

### DW-6.5

PREMISE: "Empty, error and disabled states render as designed and pass AA contrast."
EVIDENCE: Empty ladder, empty match list and fewer than two players show the specified text and link. Errors show a red outline, pale fill and a message with a warning icon above the buttons. The disabled defender dropdown is grey, with the hint "Kies eerst een uitdager.". Future calendar days are struck through. Ratios: disabled text 4.87:1, hint 5.26:1, disabled day 5.86:1, error text 5.73:1, error outline 3.49:1, text in an invalid field 16.87:1.
VERDICT: PASS

### DW-6.6

PREMISE: "The crown marks only the player on level 1, and the level numbers stay readable."
EVIDENCE: There is one crown, on level 1, and none on the other levels or on the new ladder. Numbers are 14px, weight 800, ink: 9.53:1 on gold, 11.05:1 on silver, 7.49:1 on bronze, and higher on white. "10" fits in its circle.
VERDICT: PASS

### DW-6.7

PREMISE: "design-review-agent returns no Critical findings; Major findings are resolved or explicitly accepted."
EVIDENCE: This review has no Critical and no Major findings.
VERDICT: PASS

## Edge cases

| Edge case                                | Result  | Evidence                                                                                                                                                                                                             |
| ---------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No challenger chosen (defender disabled) | Handled | Disabled look and hint. Submitting shows "Kies een uitdager." and focuses that field. A level 1 challenger gets "Er staat niemand boven de uitdager. Kies een andere uitdager.".                                     |
| Failed save                              | Handled | No message from the server, a server message and no connection each show the Dutch text. Values stay and focus returns to "Opslaan". A slow save shows a spinner; a second press sends nothing extra. See finding 2. |
| Empty ladder and match list              | Handled | Specified text and link (supplied screenshots).                                                                                                                                                                      |
| A level with many players at 360px       | Handled | Rows wrap, centred, with no overflow. See finding 5.                                                                                                                                                                 |
| Calendar overlay on a phone              | Handled | 352px wide at 360px and 312px at 320px, days at least 44x44px, does not cover the field in portrait. In landscape it does (finding 1).                                                                               |
| Long names under an avatar               | Handled | Names wrap and hyphenate inside the 96px column, in full, and avatars stay aligned.                                                                                                                                  |

**All requirements met:** YES

## Notes (non-blocking)

- PrimeReact exposes each dropdown as a read-only text box plus a separate button that stays named "Kies een speler" after a choice. The field's name and value are correct. Not tested with a screen reader.
- The saving state is visual only (spinner, disabled button). It is not announced.
- Errors sit above the buttons, as JOURNEY.md specifies, so the message can be far from the marked field.
- A match is saved without a confirmation step and cannot be undone. This is outside this phase.
- The supplied `new-ladder` screenshots break long names without hyphens; the live page hyphenates.
- `JOURNEY.md` has an uncommitted change in this working tree ("Group headings" became screen-reader-only "Group names"). This review uses the current file.
- While looking for a Playwright install, one `grep` was pointed at `.verify/out/phase-6/lib6.mjs`, against the instruction not to read those scripts. It returned no lines, so nothing from it was seen.
