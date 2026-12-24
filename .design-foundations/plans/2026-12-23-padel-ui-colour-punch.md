# Design plan: Padel UI colour punch

**Date:** 2026-12-23
**Status:** complete
**Started:** 2026-12-23 20:39
**Completed:** 2026-12-23 21:43
**Duration:** 1h 04m
**Track:** Quick
**Entry stage:** Design. Discover is skipped: JOURNEY.md has the page specs and the page structure does not change. DESIGN.md is locked; Phase 1 reopens only its colour roles, its colour rules and the look of the parts named below.
**Source:** `.design-foundations/research/2026-12-23-padel-ui-colour-punch.md`
**Branch:** `padel-ui`

## Context

**Problem:** The app has sticker outlines but reads as mostly white. Every page gets its own flat, bright background with white stickers on top, and solid black marks what counts, so the app has punch while names, scores and ranks stay easy to read.

**Success criteria:**

- Every page has its colour, and you can tell which tab you are on from the background.
- A player can spot their court's sticker at a glance on a phone, in every round.
- Winning scores and the main button are the first things you see.
- All text passes WCAG AA.

## Constraints

These hold in both phases.

- **Colour is never the only signal.** "Baan 1", the rank, the step number, the status word and the current tab stay visible as text or shape.
- **Locked and not reopened:** Inter, type scale, outline widths, radius, spacing scale, motion and focus. No gradients, blur or illustrations. Light theme only.
- **Scope:** no new features, pages or copy. Score entry behaves as described in JOURNEY.md.
- **Deliverable:** working code on `padel-ui`, not only mocks.
- **Repository checks stay green:** lint, format, tests and build. The format check covers Markdown and HTML too.
- **Commits:** one sentence on one line, without a body or trailers.

**Colour decisions** (direction chosen by the user on the sketch, row B, 2026-12-23):

| Where                                                          | Look                                                                         |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Ranking `/`                                                    | Soft mint page                                                               |
| Tournaments, one tournament, its create form, padel rules      | Sky blue page                                                                |
| Ladder, its matches, its create form, ladder rules             | Soft pink page                                                               |
| Players                                                        | Soft yellow page                                                             |
| 404                                                            | Light neutral page (assumption)                                              |
| Header                                                         | White on every page                                                          |
| Cards, inputs, ranked table, ladder circles                    | White with an ink outline                                                    |
| Winning score, main button, "Nu" mark, circle of ladder step 1 | Near-black (`--ink`) with light text                                         |
| "Baan n"                                                       | A slightly tilted sticker, one of four court colours, repeating from court 5 |
| Table rows of ranks 1 to 3                                     | Gold, silver, bronze                                                         |
| Number badges of ladder steps 1 to 3                           | Gold, silver, bronze, as today                                               |

Mint for the ranking and yellow for the players is a planner's choice: in the sketch they are the other way round, and the gold row is weak on yellow. The user judges it on the mock.

## Mock scope

The mock runs before Phase 1 and is saved as `mocks/colour-punch-mock.html`; Phase 1 makes its own sample. It follows the locked DESIGN.md for type, shape and spacing. Its new colours are provisional and marked as such in the file. It shows, at 360px and desktop width:

1. the ranking on mint;
2. a tournament on blue with a saved, an unsaved and an unplayed match, and at least four courts;
3. the ladder on pink;
4. the players on yellow.

The main button is shown flat black, without the offset shadow, and moves down when pressed; white buttons keep their shadow. This is a provisional answer to the open question about the black button.

The user judges four points: the mint and yellow swap, the strength of the page colours on a wide desktop screen, the court stickers, and the black buttons. The outcome feeds Phase 1.

**Outcome (2026-12-23):** the user approved the direction on `mocks/colour-punch-mock.html`, including mint for the ranking and yellow for the players. Review: `.design-foundations/build/2026-12-23-padel-ui-colour-punch-mock-review.md`.

- **Main button (user decision):** black with light text, a thin white gap, then the hard black shadow. It replaces the flat black button of the mock, which looked like a winning score.
- **For Phase 1 to settle, from the mock:** medals vanish in the medal rows; the orange court sticker is too close to the bronze row; the boxed table cuts a 32-character name on the desktop ranking; the current round has only a small "Nu" mark while court stickers are equally loud in every round; long names break awkwardly on the ladder; `--neutral-11` fails AA on blue and pink; the pink may go one step stronger if DW-1.6 still holds.

---

### Phase 1: Page colours and design rules

**Stage:** Design
**Model:** fable
**Doctrine:** color, design-systems, ai-tells, usability
**Gate:** Full

**Goal:** Choose the final colours, prove their contrast and lock DESIGN.md again with the new colour rules.

**Scope:**

- IN: four page colours and a neutral one, four court colours, three medal row colours, the black role with its light text; every DESIGN.md rule and component description that changes; the outline and column widths of the boxed ranked table; a styled sample.
- OUT: component code; type, spacing, motion and focus values.

**Constraints:**

- Taste signals, copied from the research doc:
  - A coloured page with white stickers, over coloured cards on a light page.
  - One colour per page, over one colour per sport.
  - Soft, light and bright page colours, over the full-strength mint and pink.
  - Solid black for selected and main elements.
  - Colour by court, over a personal colour per player.
- Generate ramps with `palette.mjs`; do not pick hex values by eye. The four page colours have about equal perceived lightness, so no tab feels heavier than another.
- Name tokens by role (page, court, medal row, strong), so Phase 2 never reads a raw colour.
- Decide and write down: the states of the black button with its white gap and shadow (rest, hover, focus, pressed, disabled, loading); the look of quiet text, links, errors and the status tag when they sit straight on a page colour; whether the rules text gets a white sheet; the fill of the dot before an `h2`; what replaces the section accent for avatars, input hover and selected options.
- Rewrite every rule that this breaks, including: the name, the "two sport accents" pin and the Direction paragraph; "neutral pages have no accent"; "no third accent"; "never white text on a fill"; "a fill never gets darker on hover" and "nothing else has a shadow", as far as the black button needs it; "gold, silver and bronze mean nothing else"; and the ranked table without a box.
- Settle the width of the boxed ranked table on the sample: names keep at most two lines at 360px.
- Render the sample from the token block only, show it to the user, and lock after an explicit yes. A subagent cannot give that yes.

**Edge cases:** a text pair below AA → reject the colour, keep the target; a gold row on the ranking page and on the blue page; the "Bezig" tag (pale blue) on the blue page; error red on pink; a blue court sticker against the blue page behind the card; a yellow court sticker, the amber unsaved mark and the gold star in one card; success green on the mint page; a disabled black button.

**Produces:** DESIGN.md (locked): colour roles, token block, contrast table, component rules; the sample `mocks/colour-punch-styled.html` with screenshots, which replaces `mocks/tournament-styled.html` as the sample DESIGN.md refers to
**Depends on:** research doc, mock outcome | **Unlocks:** Phase 2

**Done when:**

- [x] DW-1.1: DESIGN.md locked again (token block updated and the direction confirmed by the user), with no rule left that contradicts the colour decisions above.
- [x] DW-1.2: All text/background pairs pass WCAG AA (≥4.5:1) on each page colour, court colour, medal row and on black, including quiet and error text, verified by computed ratio.
- [x] DW-1.3: Outlines of inputs and buttons and the focus indicator reach ≥3:1 against each page colour and against white.
- [x] DW-1.4: Each pair of court colours differs by at least 20 ΔE2000 in normal vision and at least 10 in simulated deuteranopia and protanopia. For a pair below that under simulation, DESIGN.md names the second cue.
- [x] DW-1.5: The sample renders at 360px and desktop width with no hard-coded colours outside the token block.
- [x] DW-1.6: The four page colours lie within 8 points of CIE L\* of each other.
- [x] DW-1.7: DESIGN.md states the choice for each item under "Decide and write down", and the width values of the boxed ranked table.

---

### Phase 2: Coloured pages, in code

**Stage:** Design
**Model:** sonnet
**Doctrine:** design-systems, usability, interaction, responsive
**Gate:** Full

**Goal:** Apply the locked colours to all pages and check every state on them.

**Scope:**

- IN: `src/styles/tokens.css`, the PrimeReact theme, the page colour per route (`src/utils/getSection.ts`, `Layout` and `src/pages/_document.tsx` for the first paint), every other place that reads `--accent-*` (`globals.css`, `Round`, `Level`, `Icons`, `MatchPage`), `Prose`, and match card, standings table, ladder, card list, avatar, buttons and status tag; JOURNEY.md where it describes a changed look.
- OUT: new colour values; copy, data and API changes.

**Constraints:**

- A colour that does not work goes back to Phase 1; it is not adjusted here.
- One function decides the page colour of a route, replacing the sections. The first paint already has the right colour. Remove section tokens that are no longer used.
- The winning score is black only for the stored score. While someone types, the box is white.
- DESIGN.md is not changed here. Measured name widths go in JOURNEY.md.

**Edge cases:** page shorter than the screen, and overscroll on a phone, both show the page colour; court 5 and up; a tilted sticker in a narrow card; tied players sharing a medal row; a top-three player without a played match gets no medal row; overlays of dropdown, multiselect and calendar; error, disabled and loading states; an avatar with a photo; the inline style of the 404 page; forced-colours mode.

**Produces:** the restyled pages on `padel-ui`; JOURNEY.md updated
**Depends on:** Phase 1

**Done when:**

- [x] DW-2.1: Token coverage: every colour comes from a semantic token in DESIGN.md, with no hard-coded colours in components.
- [x] DW-2.2: At 360px and desktop width, all ten pages and the 404 page have the background from the colour decisions table, and the header is white on each.
- [x] DW-2.3: A court has the same sticker colour in every round, and court 5 repeats the colour of court 1.
- [x] DW-2.4: Saved, unsaved, error, saving and unplayed match cards are distinguishable, also in greyscale.
- [x] DW-2.5: Buttons and inputs show designed default, hover, focus, pressed, disabled and loading states on each page colour.
- [x] DW-2.6: Rendered text passes WCAG AA; outlines and focus reach ≥3:1.
- [x] DW-2.7: There is no sideways scrolling at 320px, controls on a phone are at least 44px high, and names in the ranked table still fit within two lines at 360px.
- [x] DW-2.8: JOURNEY.md has no statement that contradicts DESIGN.md, such as the two sport sections or a neutral `/players`.
- [x] DW-2.9: On a page shorter than the screen and on overscroll the page colour fills the screen, and in forced-colours mode the winner, the current tab and all controls stay recognisable.
- [x] DW-2.10: The design-review-agent returns no Critical findings; Major findings are resolved or explicitly accepted.

---

## Verification plan

**Level:** rendered pages in the running app, at 320px, 360px and desktop width. `.verify/app.sh` starts the app on its own database. Its seed only adds players, so add tournaments in each status, one with at least five courts, and ladder matches.

| Check                                                       | Items            |
| ----------------------------------------------------------- | ---------------- |
| DESIGN.md locked by the user                                | DW-1.1           |
| Contrast of text, outlines and focus                        | DW-1.2, 1.3, 2.6 |
| Court colours apart                                         | DW-1.4, 2.3      |
| Token coverage                                              | DW-1.5, 2.1      |
| Page colours and component states                           | DW-2.2, 2.4, 2.5 |
| Page colours even, choices written down, JOURNEY.md in line | DW-1.6, 1.7, 2.8 |
| Short pages, overscroll and forced colours                  | DW-2.9           |
| Phone use                                                   | DW-2.7           |
| Independent review                                          | DW-2.10          |

**Dirty cases:**

- Phase 1: a text pair below AA → the colour is rejected, the target is not lowered.
- Phase 1: no explicit yes from the user → DESIGN.md is not locked and Phase 2 does not start.
- Phase 2: a save that fails → the error is visible and readable at 360px.
- Phase 2: a tournament with five courts → "Baan 5" is readable and has the colour of court 1.

## Execution log

### Phase 1: Page colours and design rules (Gate: Full)

- [x] BUILD: discovery, design and production complete (2 attempts)
- [x] REVIEW: PASS on the second attempt. The first failed on the keyboard focus of a dropdown option; colours that had drifted from the approved mock were corrected in the same round
- [x] Colours confirmed by the user on the sample, 2026-12-23
- [x] Committed

Commit: 03db3de

Accepted: courts 1 (blue) and 4 (violet) look alike with red-green colour blindness; "Baan n" tells them apart. The page yellow and the row gold are derived from a ramp hue with raised chroma instead of a plain ramp step.

Summary: DESIGN.md is locked with one colour per page, four court colours, medal rows and the black role; the sample is `mocks/colour-punch-styled.html`.

### Phase 2: Coloured pages, in code (Gate: Full)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: PASS on the second review. The first one failed on dropdowns of 42px; the measured height is 48px (42px is the inside of the outline), and it left several states unchecked, so it was run again
- [x] Committed

Commit: d4db856

Not checked: overscroll and touch on a real phone, and a screen reader.

Minor findings left open: in forced colours the calendar's "today" mark, the dot before an `h2` and the round lines disappear; arrow keys do not move between options in the player multiselect; the default 404 page scrolls a little.

Summary: all pages have their own background colour with white cards, court stickers, medal rows and black winning scores; JOURNEY.md matches.
