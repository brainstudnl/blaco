# Design Review: Phase 1 - JOURNEY.md page specs (review 2)

## Rendered Evidence (Step 0)

- Screenshot: none. Spec-only phase; no rendered artifact.
- Surface: `/Users/mathijs/Code/blaco/JOURNEY.md` (569 lines), checked against app source in `src/pages` and `src/components`, and against `src/domain/americano.ts`.
- Pixel gap: header and tab widths were measured, not seen. Measurement method: headless Chrome on a throwaway page in `/tmp/dw-measure`, using a copy of `Inter-roman.var.woff2` (variable, weights 100 to 900). Measured text widths: "Toernooien" 700 at 15px = 83.25px (spec: 83); "Brainstud Padel" 18px 800 = 139.97px; "Nieuw toernooi" 14px 700 = 104.06px; "Wedstrijd registreren" 14px 700 = 145.63px; "Ranglijst" 600 = 62.56px; "Ladder" 600 = 50.88px; "Spelers" 600 = 54.98px.
- Detector: Assessment B is N/A (no rendered artifact). Not run.

## Triage

- Baseline (always-on): usability (Nielsen's 10, fit arithmetic, target sizes) and journey (page-spec completeness, entry points, exits).
- Dispatched: usability, journey. Both are the doctrine files named in the dispatch prompt.
- Not applicable: data-viz, behavioral, deceptive-patterns (no charts, no persuasion surface). content-design was not loaded; copy was checked only for consistency with the spec's own Dutch rule.
- Deferred: none.

## Cross-Pillar Findings (ONE ranked report)

| Severity | Pillar    | Problem                                                                                                                                                                                                                                                                                                                                                                        | Principle                                                                                                                                 | Fix                                                                                                                                                                                                                       |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Major    | journey   | §Shared rules "At 640px and up" (line 168) says "all columns: #, Speler, Toernooien (ranking only), Gespeeld, Gewonnen, Saldo, Gemiddeld, Punten". The column table (lines 172 to 178) hides Saldo on the ranking and Gemiddeld and Toernooien on the tournament page, so no page shows that set. The 640px name width ("about 140px", line 166) depends on which set applies. | Spec consistency; the spec must say what happens (edge rule "long names")                                                                 | Replace line 168 with two lists: ranking at 640px = #, Speler, Toernooien, Gespeeld, Gewonnen, Gemiddeld, Punten; tournament at 640px = #, Speler, Gespeeld, Gewonnen, Saldo, Punten. Then state the name width for each. |
| Major    | usability | Fit arithmetic for the standings name column is not reproducible. 227px at 360 and 187px at 320 (line 170) assume a combined width of about 101px for "#" and "Punten" plus paddings, but no column widths or paddings are given. The 640px figure of "about 140px" (line 166) has no basis at all. The claim "cuts only at 640px" cannot be checked from the spec.            | Usability: fit claims must be checkable (Fitts/readability is not the issue here; this is the spec's own "fit assumptions" rule, line 64) | Give the rank-column and points-column widths and the cell padding, so the name width at 320, 360 and 640 can be recomputed.                                                                                              |
| Minor    | usability | Resting help line covers only one resting player (line 390: "rust 1 speler" / "iedereen speelt elke ronde"). The app already produces "rusten N spelers" for N of 2 or more (`src/pages/tournaments/create.tsx` line 195). The spec does not say what the line reads for 3 or 5 resting players, for example 11 players on 2 courts or 7 players on 1 court.                   | Edge "odd number of players resting": the Rust line is specified (line 356), but the help line is not                                     | Add the plural form to the Resting state, e.g. "…: elke ronde rusten 3 spelers." (concept copy).                                                                                                                          |
| Minor    | usability | Tab label weight changes width. The current tab is weight 700 and others are 600. Measured: Ranglijst +1.3px, Toernooien +1.3px, Ladder +0.5px, Spelers +0.9px when they become current. The tab row therefore shifts by a few pixels on every page change. Fit still passes (see DW-1.2).                                                                                     | Nielsen #4 consistency; Doherty/layout stability                                                                                          | Keep the tab text at 600 and mark the current tab with the bar and colour, or fix the width of every tab with a min-width equal to its 700 width.                                                                         |
| Minor    | journey   | The 404 page is English ("Its text is English", line 567), though line 3 says interface text is Dutch. The decision is stated, so it is handled, but it contradicts the file's own copy rule.                                                                                                                                                                                  | Nielsen #4 consistency (language)                                                                                                         | Either name this as a deliberate exception in line 3, or add a Dutch 404 text as concept copy.                                                                                                                            |
| Minor    | journey   | The example second line (line 180, "1 gespeeld · 1 gewonnen · saldo +6") shows Saldo, which the ranking hides (line 177). It is an example for the tournament page only, and the spec does not say so.                                                                                                                                                                         | Spec clarity                                                                                                                              | Label the example as the tournament page's second line, and give the ranking's second line as well.                                                                                                                       |
| Minor    | journey   | Line 275: "round 5 starts roughly 2400px down" and "standings roughly 5000px down" are labelled estimate. Not a defect, but no method is given.                                                                                                                                                                                                                                | Spec traceability                                                                                                                         | Note how the estimate was made, or drop the numbers.                                                                                                                                                                      |
| Minor    | journey   | Line 264: "On a phone the same page stays open between rounds (assumption)". Fine as an assumption. The "Between" width (640 to 767) for match-card layout is not stated for the ladder create form, where two columns start at 768 (line 527) and the tournament create form uses 640 (line 380). Two breakpoints for similar forms with no reason stated.                    | Consistency across forms                                                                                                                  | State the reason for 640 on /tournaments/create and 768 on /ladder/matches/create, or use one breakpoint.                                                                                                                 |
| Minor    | journey   | "/ladder/matches": "Replaces the table with the hidden header" (line 486) is unclear, and the page is a card list, not a table.                                                                                                                                                                                                                                                | Spec clarity                                                                                                                              | Rewrite as: "Pattern: card list. The page header replaces the table header (none)."                                                                                                                                       |
| Note     | usability | The match card save-state row ("Baan 2" with "● Niet opgeslagen", line 199) is not measured at 360. It is short, so it should fit inside the 298px card interior.                                                                                                                                                                                                              | Fit assumptions (line 64)                                                                                                                 | Add the arithmetic, or measure it once with the fonts.                                                                                                                                                                    |
| Note     | journey   | DESIGN.md tokens ("ink and base tokens", line 569) are referenced but DESIGN.md is not written (line 3). The 404 override cannot be implemented until they exist.                                                                                                                                                                                                              | Dependency                                                                                                                                | Mark the dependency in the 404 entry.                                                                                                                                                                                     |

No Critical finding. No rendered surface exists, so no contrast or pixel check was possible.

## Requirement Fulfillment

### DW-1.1

PREMISE: JOURNEY.md `## Page specs` has a complete entry for each of the ten pages: purpose, entry points, content blocks in order, states, primary action, exit.
EVIDENCE: Lines 279 to 563 cover all ten pages (`/`, `/tournaments`, `/tournaments/[id]`, `/tournaments/create`, `/rules`, `/players`, `/ladder`, `/ladder/matches`, `/ladder/matches/create`, `/ladder/rules`). Each has **Purpose**, **Entry points**, **Content blocks (in order)**, **States**, **Primary action** and **Exit**. The 404 entry (line 565) is outside the ten pages and is not required.
VERDICT: PASS

### DW-1.2

PREMISE: The header spec shows the app name, four links and action button, and the page header spec shows the title and rules link, at 360px and at desktop width, with every target at least 44px high and "Toernooien" on one line.
EVIDENCE: Shared header (lines 93 to 122) lists app name, action button and nav with Ranglijst, Toernooien, Ladder, Spelers; the 360px and desktop diagrams (lines 105 to 114) show them. Page header (lines 124 to 149) gives the h1, meta line and page links at 360 and desktop. Target sizes: tabs 48px (line 85), app name, button and page links 44px (line 86), with the general rule at line 81. Toernooien: measured 83.25px at 15px/700 (spec 83). Tab row at 320px: available 312px; sum of tab content (text + 8px padding) = 283.67px; free space 28.33px; Toernooien tab = 91.25 + 7.08 = 98.3px (spec 98). At 360px: 108.3px (spec 108). Both match, so Toernooien does not wrap. Row 1 at 360px: name 139.97 + button 104.06 + 24 padding = 268.03px in 328px, fits. Ladder button at 360px: 139.97 + 169.63 = 309.6px in 328px, fits. At 320px, the ladder button wraps (available 288px), which matches the spec's "below 360px wraps" (line 120). Desktop (736px content at 768px): name 139.97 + tabs ~347 + ladder button 169.63 = ~657px, fits.
VERDICT: PASS

### DW-1.3

PREMISE: Each page spec names its section (padel, foosball or neutral) and its list or table pattern.
EVIDENCE: Every entry from line 279 to line 563 has **Section:** and **Pattern:** lines. Values: `/` padel, ranked table; `/tournaments` padel, card list; `/tournaments/[id]` padel, ranked table and match cards; `/tournaments/create` padel, none (form); `/rules` padel, none (text); `/players` neutral, card list; `/ladder` foosball, ladder levels; `/ladder/matches` foosball, card list; `/ladder/matches/create` foosball, none (form); `/ladder/rules` foosball, none (text). These agree with the IA table (lines 36 to 48).
VERDICT: PASS

### DW-1.4

PREMISE: The match card spec fits two pairs of names and two numeric inputs at 360px without horizontal scrolling.
EVIDENCE: Lines 208 to 209: 360 − 32 = 328px card; − 6 outline − 24 padding = 298px inside. Score column 64 + 12 gap; avatar 25 + 8 gap; name text 189px. Names use `overflow-wrap: anywhere` and `min-width: 0` (line 70), with no nowrap (line 72), so long names wrap and never widen the card. Inputs are 64px wide (line 87). Layout diagram lines 199 to 205 shows two rows of pairs with the score to the right. Arithmetic: 189 + 64 + 12 + 25 + 8 = 298, exact. The save-state row was not measured (see Note).
VERDICT: PASS

**All requirements met:** YES

## Edge cases (listed in the prompt)

| Edge case                                      | Verdict | Evidence                                                                                                                                                                                                                     |
| ---------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 360px width                                    | Handled | Header, page header, match card and ladder columns given at 360 (lines 103 to 121, 132 to 138, 196 to 211, 469).                                                                                                             |
| No sideways scrolling at 320px                 | Handled | Line 60 states it. Header (line 121, 288px), match card (line 209, 149px name), ladder (line 469, 2 per row), calendar (line 91, 312/7). Standings at 320 is stated, but its arithmetic is not reproducible (Major finding). |
| Long player and tournament names               | Handled | Name rule, lines 66 to 73; card lists (158); chips (391); match card (210).                                                                                                                                                  |
| Odd number of players resting                  | Handled | "Rust:" lists every resting name and wraps (line 356); example at line 390. Plural help line not given (Minor finding).                                                                                                      |
| Empty ranking                                  | Handled | Line 297.                                                                                                                                                                                                                    |
| Empty tournament list                          | Handled | Line 323.                                                                                                                                                                                                                    |
| Empty ladder                                   | Handled | Line 474.                                                                                                                                                                                                                    |
| Empty match list                               | Handled | Line 500.                                                                                                                                                                                                                    |
| Empty player list                              | Handled | Line 442.                                                                                                                                                                                                                    |
| Fewer than four players on /tournaments/create | Handled | Lines 386 to 387: no form and the link "Voeg eerst spelers toe"; fewer than four chosen disables submit with help text. Source agrees (`create.tsx` line 88, `PLAYERS_PER_COURT`).                                           |
| Default 404 page                               | Handled | Lines 565 to 569: default page under the shared header, English text, CSS override. Copy language conflicts with line 3 (Minor).                                                                                             |

**Verdict per edge case:** all handled. None is unhandled, so no edge-case FAIL.

## Source checks (current app, for the spec's change list)

- `PlayerChip` has `white-space: nowrap` and `text-overflow: ellipsis` (`src/components/PlayerChip/PlayerChip.module.css` lines 14 to 15). The spec says to remove both (line 73). Correct.
- `StandingsTable` has `nowrap` only on the narrow and number columns, not on names. The spec's two-line rule (line 72) is not contradicted.
- `Layout.tsx` has a theme toggle (aria-label "Licht thema"). The spec says it is removed (line 122). Correct.
- `MatchCard` shows the raw `Error.message` (`MatchCard.tsx` line 80). The spec asks for one Dutch message (line 248). Correct.
- The resting help text in source uses "rust 1 speler" and "rusten N spelers" (`create.tsx` lines 193 to 195). The spec shows only the first form.
- Round count: `defaultRoundCount(9, 2)` gives 9 rounds (resting 1, cycle 9), so "1 van 18 gespeeld" (line 343) is consistent with 9 rounds and 2 courts.

## Notes (non-blocking)

- No rendered artifact. Measurements were done with headless Chrome on a throwaway page in `/tmp/dw-measure`, outside the repository.
- The standings column widths (227px, 187px, "about 140px") could not be verified from the spec. See the Major finding.
- The spec uses the term "concept" for several copy strings. Those were treated as copy, not as requirements.
- `.design-foundations/build/` was not read. No changes were made to `JOURNEY.md` or app code.

## Issues (if FAIL)

None blocking. Major items to fix before the spec is used to build:

1. Line 168 contradicts the column table (lines 172 to 178) at 640px. Give the ranking and tournament column sets separately.
2. Standings name widths (lines 166 to 170) are not reproducible. Give the column widths and paddings.

**Verdict: PASS** (all four DW items and all listed edge cases are met; two Major spec-consistency findings are recorded for correction)
