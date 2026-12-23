# Design Review: Phase 7 - padel UI restyle, all ten pages

**Verdict: FAIL.** One done-when item fails (DW-7.6), and two Major findings are open. There are no Critical findings. Both Major fixes are small. **Current verdict after the re-checks: PASS. See "Re-check" at the end.**

## Rendered evidence

- Running app at `http://localhost:3100`, temporary headless Chrome, closed after the run. Every POST and PUT was mocked.
- All ten pages and `/tournaments/999` at 1280, 360, 320 and 640px wide (640x400 stands for 200% zoom on a 1280x800 screen).
- Keyboard runs on both create forms and score entry at 1280 and 360px.
- Scripts, screenshots and saved HTML: `.verify/out/review-7/`.

## Assessment B: deterministic detector

- Command: `node .../scripts/detect.mjs html/*.html > detect.json` in `.verify/out/review-7/`
- Exit: 0 (ran). Opened after the Assessment A findings were fixed: yes.
- 168 hits, 2 rules. None counts as a finding after checking the real page.

| Rule            | Hits | What the hits are                                                    | Result                                                                                                             |
| --------------- | ---- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `nested-cards`  | 157  | Header button, avatars, score inputs, dropdown labels, winning score | False. These are controls and marks with an outline, not cards. No card sits inside a card.                        |
| `overused-font` | 11   | "Inter" as the primary face                                          | Accepted in advance: `DESIGN.md` records Inter as the user's choice, with weight, `cv11` and `ss03` for character. |

## Triage

- Always on: visual and usability (including WCAG operability).
- Also checked: the ranked tables, short interface copy and the score entry flow.
- Not applicable: conversion and deceptive patterns (the app sells nothing).
- Distinctiveness: passes. The direction can be named ("sticker-sheet scoreboard": ink outlines, hard shadow on pressable things, flat mint and pink).

## Findings

| Severity | Pillar    | Problem                                                                                                           | Principle                              | Fix              |
| -------- | --------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ---------------- |
| Major    | visual    | M1. The resting players' names ("Rust: Hanna") are 14px on the desktop tournament page                            | DW-7.6; legibility at a distance       | See "Issues", M1 |
| Major    | usability | M2. Each player checkbox that gets keyboard focus in the "Spelers" list has no accessible name                    | WCAG 4.1.2 name, role, value (level A) | See "Issues", M2 |
| Minor    | usability | N1. The ladder player list shows a search box that keyboard typing never reaches                                  | Nielsen #4 consistency, #7 efficiency  | See "Issues", N1 |
| Minor    | visual    | N2. Names of 35 and 38 characters are cut in the ranking, under the accepted limit of about 40                    | Nielsen #6 recognition; `JOURNEY.md`   | See "Issues", N2 |
| Minor    | usability | N3. Arrow keys in the "Spelers" list scroll the focused checkbox out of view, and Enter does nothing              | WCAG 2.4.11 focus not obscured         | See "Issues", N3 |
| Minor    | usability | N4. After adding a player with the "Toevoegen" button, focus drops to the page                                    | WCAG 2.4.3 focus order                 | See "Issues", N4 |
| Minor    | usability | N5. With four players chosen and no name, "Toernooi starten" stays grey and nothing on screen says why            | Nielsen #1 visibility, #9 recovery     | See "Issues", N5 |
| Minor    | visual    | N6. On the 404 page the number and the sentence no longer line up (12px apart), and the divider covers only "404" | Alignment (Gestalt continuity)         | See "Issues", N6 |

## Requirement fulfillment

### DW-7.1

PREMISE: Screenshots of all ten pages at 360px and desktop width show the same header, page header, list, table and form patterns.

EVIDENCE: One header everywhere (107px two-row on the phone, 63px one row at 768 and 1280px). One page header (`h1`, intro, links right on desktop and stacked on the phone). Tournament, player and match lists use the same outlined card; only linked cards have the shadow. Ranking and tournament use the same table. Both create forms use the same labels, fields and "Annuleren" plus primary button. The ladder pyramid is the documented exception.

VERDICT: PASS

### DW-7.2

PREMISE: Token coverage: no Lara variables and no hard-coded colours, font sizes or radii remain in the styles.

EVIDENCE: A search of `src/` outside `tokens.css` found no hex, `rgb()` or `hsl()` colour, no Lara variable and no literal `font-size` or `border-radius`. Every such declaration uses a token (or `inherit`).

VERDICT: PASS

### DW-7.3

PREMISE: All rendered text/background pairs pass WCAG AA, and outlines and focus reach ≥3:1.

EVIDENCE: Computed colours on all pages, plus open lists, hover, selected, error and calendar states. Lowest enabled text pair: 4.87:1 ("Afgerond" tag). Other low pairs: 5.20 ("Bezig"), 5.26 (quiet text on the page), 5.46 (ink on pink). Outlines and focus rings are ink, 17:1 or more on the page and card. The error outline is visible on its pale fill. Disabled controls are exempt.

VERDICT: PASS

### DW-7.4

PREMISE: Both create forms and score entry can be completed by keyboard, with visible focus on every step.

EVIDENCE: At 1280 and 360px: the tournament form sent `POST /api/tournaments` (Tab to each option, Space to choose, Escape, Tab to "Toernooi starten", Enter). The match form sent `POST /api/ladder/matches`. Score entry sent `PUT /api/matches/7` and focus moved to the card with a ring. Every step showed a ring. The calendar covering its field is already accepted. M2 and N3 are about the name and the arrow keys; they do not stop completion.

VERDICT: PASS

### DW-7.5

PREMISE: The rendered pages keep `aria-current` on the active link and the existing accessible names of match cards and score inputs.

EVIDENCE: Exactly one visible `aria-current="page"` on each page with an active link; none on `/rules` and 404, as specified. The accessibility tree gives forms such as "Baan 1: Eva en Jesse tegen Iris en Femke de Jong" and inputs such as "Punten van Eva en Jesse".

VERDICT: PASS

### DW-7.6

PREMISE: On the tournament page at desktop width, names are at least `--text-base` and scores at least `--text-xl`, so a group can read them on a shared screen.

EVIDENCE: Names in match cards and the standings are 16px, match scores 24px, standings points 20px. The names on the "Rust:" line are 14px (`--text-sm`), in all nine rounds.

VERDICT: FAIL

### DW-7.7

PREMISE: design-review-agent cross-pillar synthesis over all ten pages returns no Critical findings; Major findings are resolved or explicitly accepted.

EVIDENCE: No Critical findings. M1 and M2 are Major, not resolved and not accepted.

VERDICT: FAIL until M1 and M2 are fixed or accepted

**All requirements met:** NO

## Edge cases

- **Default 404 (`/tournaments/999`):** PASS. It is the English Next.js page under the shared header, as decided. The alignment flaw from the app's own heading style is N6.
- **Reading a tournament from a distance:** FAIL on the "Rust:" names (M1). Scores, winners (fill, weight and star) and match names read well.
- **Browser zoom at 200%:** PASS. No sideways scrolling on any page at 640px or 320px, the layout switches to the phone version, and the calendar can be scrolled into view.

## Issues

### M1. Resting names are too small (Major)

- File: `src/components/Round/Round.module.css` (`.resting`, `.names`)
- Fix: from 768px, give `.resting` or `.names` `font-size: var(--text-base)`.

### M2. Player checkboxes have no name (Major)

- File: `src/pages/tournaments/create.tsx` (the `MultiSelect`, `pt`)
- Seen: the focused element is an `input type="checkbox"` with role "checkbox" and name "". The name sits on the surrounding `li role="option"`, which does not have focus. A screen reader user cannot tell which player they are ticking.
- Fix: give each item checkbox the player's name as `aria-label` through the pass-through options, or take the checkbox out of the tab order so that focus stays on the named option. Check the accessibility tree afterwards.

### N1. Search box in the ladder player list (Minor)

- File: `src/pages/ladder/matches/create.tsx` (`PlayerDropdown`)
- Seen: after opening with Enter or a click, focus stays on the field. Typing "Jong" leaves the search box empty and highlights "Jesse". Tab closes the list and goes to "Punten". Every player can still be picked with the arrows.
- Fix: focus the search input when the list opens, as the "Spelers" list does, and check that arrows and Enter still choose.

### N2. Names cut under 40 characters (Minor)

- File: `src/components/StandingsTable/StandingsTable.module.css`
- Seen: at 1280px the name is 129px wide and "Wilhelmina van den Bosch-Oosterhout" (35) and "Christiaan Vanderbroekhuizenstraatmans" (38) are cut. At 360px the 38-character name is cut too. There is no way to see the rest on the ranking.
- Fix: give the name column more room (for example less padding on the number columns, or three lines), or accept the lower limit.

### N3. Arrow keys in the "Spelers" list (Minor)

- File: `src/pages/tournaments/create.tsx`
- Seen: with focus on a checkbox, ArrowDown scrolls the list natively. Focus does not move and ends up behind the list header or outside the list. Enter does not tick.
- Fix: the second option under M2 (focus on the option) is likely to solve this too.

### N4. Focus lost after adding a player (Minor)

- File: `src/pages/players/index.tsx`
- Seen: Tab to "Toevoegen", Enter: focus is on `body` after saving, because the button becomes disabled. Enter from the input keeps focus there.
- Fix: after a successful save, focus the name input.

### N5. No visible reason for the disabled button (Minor)

- File: `src/pages/tournaments/create.tsx`
- Seen: "Naam" looks the same as an optional field. The help line only talks about players.
- Fix: show a short line such as "Vul een naam in." when the players are complete and the name is empty. This is new copy, so add it to `JOURNEY.md`.

### N6. 404 alignment (Minor)

- File: `src/styles/globals.css`
- Seen: the global `h1, h2, h3 { line-height }` overrides the line height that the default page's `h1` inherits (26.4px instead of 48px).
- Fix: add `html .next-error-h1 { line-height: inherit; }`.

## Notes (non-blocking)

- The focus trap in the open "Spelers" list cycles until Escape or "Sluiten". Both work.
- The ladder's 96px columns hyphenate some names mid-word ("Annemarij-ke", "Maximili-aan"). This follows the name rule.
- "Baan 1" and "Nu" are 12px, as `DESIGN.md` sets them. On a shared screen they are the weakest text for finding your court.
- Not tested: real devices, a screen reader, the empty states and server error messages.

## Re-check

**Verdict: PASS.** M1, M2, M3, N4 and N6 are fixed. One new Minor finding (N7) is open. This section replaces the verdicts above.

Measured on the running app in temporary headless Chrome at 1280 and 360px, with every POST and PUT mocked. The detector was not run again.

| Finding               | Result | Measured                                                                                             |
| --------------------- | ------ | ---------------------------------------------------------------------------------------------------- |
| M1 resting names      | Fixed  | All nine "Rust:" lines are 16px at 1280px. On the phone they stay 14px, which DW-7.6 does not cover. |
| M2 checkbox names     | Fixed  | Each focused checkbox has the player's name, also after filtering and clearing the filter.           |
| N4 focus after adding | Fixed  | Focus is on the empty name field after using the button and after Enter in the field.                |
| N6 404 alignment      | Fixed  | The centres of "404" and the sentence are 1px apart and the divider is 48px high.                    |

N1, N2, N3 and N5 are accepted and were not tested again.

**Keyboard:** both create forms, score entry and adding a player on `/players` complete at both widths. Each sent its request, with a visible focus ring along the way.

### M3. Checkbox state after Space (Major, fixed)

The first re-check found that a focused player checkbox reported the opposite state after Space. The list changed afterwards and was measured again at 1280 and 360px, comparing the accessibility tree with the selected rows and the chips:

- Space and the mouse (on the box and on the row), several times in a row, mixed, after filtering, after clearing the filter and after reopening: checkbox, row and chip agree every time.
- "Alle spelers kiezen" by Space and by mouse, then unticking one player: all 16 checkboxes, the header box and the chips agree.
- Ticking again after removing a chip works.
- The tournament form still completes by keyboard (`POST /api/tournaments`, mocked), with a ring on the focused checkbox.

Enter and the arrow keys still do not tick or move; that is the accepted N3.

### N7. Option names are doubled (Minor, new)

- File: `src/pages/tournaments/create.tsx` (`nameCheckbox`)
- Seen: each row in the player list is now named "Anna Anna" in the accessibility tree: the checkbox label plus the visible text. A screen reader that reads the row says the name twice. The focused checkbox says it once.
- Principle: WCAG 4.1.2 name, role, value; Nielsen #8 minimalist design.
- Fix: also set `aria-label` with the player's name on the surrounding `li`.

### Current verdicts

- **DW-7.6: PASS.** At 1280px names are at least 16px, match scores 24px and standings points 20px.
- **DW-7.7: PASS.** No Critical findings and no open Major findings. N1, N2, N3 and N5 are accepted.
