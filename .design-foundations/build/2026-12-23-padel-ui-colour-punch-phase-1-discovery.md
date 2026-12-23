# Discovery + Design: Phase 1 - Page colours and design rules

## Artifacts Found / Current State

- `DESIGN.md` exists and is locked as "Mint Sticker": two sport accents (mint for padel, pink for foosball) on a neutral page, ink text on every fill, a ranked table without a box.
- `JOURNEY.md` exists with page specs and final copy for all ten pages.
- `mocks/colour-punch-mock.html` is the approved mock with four pages. Its new colours are marked provisional. Its review is `.design-foundations/build/2026-12-23-padel-ui-colour-punch-mock-review.md`.
- `mocks/colour-punch-styled.html` does not exist yet.
- The code reads `--accent-solid`, `--accent-on-solid` and `--accent-subtle` for the main button, the winning score, selected options, checked boxes, chips, input hover and avatars. The new tokens must cover each of these uses.

## Gaps

- No tokens for page colours, court colours, medal rows or the black role.
- Rules in DESIGN.md that the colour decisions break: the name, the "two sport accents" pin, the Direction paragraph, "neutral pages have no accent", "no third accent", "never white text on a fill", "gold, silver and bronze mean nothing else" and the ranked table without a box.
- `palette.mjs` cannot make a bright light yellow. Its step 5 at a yellow seed is beige (`#eae0a3` at seed 100), because the ramp gives step 5 only 44% of the peak chroma. See "Design Decisions".
- The mock shows no disabled, loading or error state, no "Gepland" or "Afgerond" tag, and no error text on a page colour.

## Gate Status

- DESIGN.md: present and locked. This phase reopens its colour roles, colour rules and the look of the parts named in the plan, and proposes a new lock.
- JOURNEY.md: present.
- Prerequisites: research doc and mock outcome are present. The user approved the direction and chose the black button with a white gap and a shadow.

## DW Verification

| DW-ID  | Done-When Item                                                                                                                                                               | Status  | Evidence                                                                                                                                                                                                                                                                 |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| DW-1.1 | DESIGN.md locked again, with no rule left that contradicts the colour decisions                                                                                              | COVERED | Token block updated; a search of DESIGN.md for the old rules finds none. The user's confirmation is pending: the status line says so, and a subagent cannot give it.                                                                                                     |
| DW-1.2 | All text pairs pass AA on each page colour, court colour, medal row and on black                                                                                             | COVERED | Contrast: a script resolves every token pair and computes the WCAG ratio; it exits non-zero below 4.5:1. Lowest text pair 4.79:1.                                                                                                                                        |
| DW-1.3 | Outlines of inputs and buttons and the focus indicator reach 3:1 against each page colour and against white                                                                  | COVERED | Contrast: the same script, target 3:1. Lowest pair 4.16:1 (outline of an invalid input on the pink page). The focus ring of an option is 15.51:1 or more, also on a hovered and on a selected option.                                                                    |
| DW-1.4 | Court colours differ by at least 20 ΔE2000, and at least 10 in simulated deuteranopia and protanopia; for a pair below that under simulation, DESIGN.md names the second cue | COVERED | Computed ΔE2000 for all six pairs, with the Machado simulation at full severity. Lowest 22.4 in normal vision. Under simulation five pairs are 11.1 or more; blue and violet (courts 1 and 4) are 1.1 and 5.6, and DESIGN.md names the court number as their second cue. |
| DW-1.5 | The sample renders at 360px and desktop width with no hard-coded colours outside the token block                                                                             | COVERED | Render: screenshots at 360px and desktop width. Tokens applied: a search of the sample for colour values outside the token block.                                                                                                                                        |
| DW-1.6 | The four page colours lie within 8 points of CIE L\* of each other                                                                                                           | COVERED | Computed L\*: 89.4, 88.8, 83.0 and 90.4, a spread of 7.4.                                                                                                                                                                                                                |
| DW-1.7 | DESIGN.md states the choice for each item under "Decide and write down", and the table widths                                                                                | COVERED | A section in DESIGN.md per item; the widths are measured in the rendered sample.                                                                                                                                                                                         |

**All items COVERED:** YES (DW-1.1 waits for the user's confirmation, which this phase cannot give)

## Design Decisions

Every colour is a step of a `palette.mjs` ramp (`--chroma vivid --scheme light`), with two exceptions that are named below: the yellow page and the gold of a medal row. Both keep the hue of their ramp and raise the chroma, and DESIGN.md states the derivation.

**Page colours.** Mint is seed 166.19 step 5, blue is seed 240 step 5, pink is seed 346.19 step 6. Steps 1 to 8 of a ramp have a fixed lightness, so the same step gives the same lightness for every hue (doctrine: perceptually equal lightness, colour chapter 8). Pink goes one step stronger, as the plan allows: at step 5 it is the weakest of the four. The spread is 7.4 L\*.

**Yellow.** The ramp's own step 5 at seed 100 is beige, and the user chose yellow on the mock (`#f9e77b`). That value has an L\* of 91.1, which is 8.13 from the pink page, just over the limit. The page yellow is `oklch(0.915 0.13 100)`, `#f7e57a`: the hue of the ramp, and the highest lightness that keeps the spread within 8. It is 0.4 ΔE from the approved yellow.

**Neutral page (404).** `--neutral-4`.

**Text on a page colour.** `--neutral-11` fails on blue and pink, and `--neutral-12` is 9.8 ΔE from ink. Quiet text on a page is step 12 of that page's own hue: dark green on mint, navy on blue, plum on pink, olive on yellow. It is 9.09:1 or more and differs from ink by its tint (17 to 32 ΔE). This also avoids grey text on a coloured background (ai-tells: grey text on colour looks washed out). Error text on a page is a new step, `--error-12`, at 9.04:1 or more. `--error-11` stays for errors on a card.

**Court colours.** The approved mock had blue (`#4eb5f6`), orange, green (`#00d7a0`) and a fourth. Blue and green stay: they are seed 240 step 8 and seed 166.19 step 9. Orange goes, because it is 4.9 ΔE from bronze. Court 2 is pink (seed 350 step 8, `#ff70bb`) and court 4 is violet (seed 295 step 8, `#b296ff`). The four are about equally light (L\* 67 to 77) and each has ink contrast of 7.6:1 or more. Each is at least 22.0 ΔE from gold, row gold, silver and bronze.

One pair does not reach 10 under simulation: blue and violet, 1.1 with deuteranopia and 5.6 with protanopia. A search found no fourth colour that passes against blue, pink and green and is also as light and as strong as they are: what passes is yellow or lime (11.5, but 12 to 17 ΔE from gold and much lighter), or a pale or dark step. Red-green colour blindness leaves lightness and the blue-to-yellow axis, and the yellow end belongs to gold. DW-1.4 allows a pair below the target when DESIGN.md names its second cue. The cue is the court number in the sticker and at the start of the card's accessible name. The pair is courts 1 and 4, so it only meets in a tournament with four courts. A court may share its hue with a page: the sticker always sits on a white card with an ink outline.

**Medal rows.** Row gold has its own value, `--medal-gold-bright` (`oklch(0.83 0.17 85)`, `#f9bd01`), the gold of the approved mock; over a whole row the ramp's step 9 looks like mustard. The star, the crown and the level badge keep `--medal-gold`. The two are 4.4 ΔE apart and never touch, because the medal in a row is white. Ink on row gold is 11.34:1. The unsaved mark keeps the amber of `--warning-9` and its diamond shape.

**Black.** `--strong` is ink and `--on-strong` is the card colour, at 18.97:1.

**Main button.** Black fill, light text, the usual 3px ink outline, and a shadow in two layers: 2px in the card colour, then ink out to 6px. The white is part of the shadow and not an outline, so the edge of the button is still ink against the page (doctrine: signifiers, Norman 1988/2013). Hover, press, focus and disabled follow the default button.

**Findings from the mock:**

| Finding                           | Decision                                                                                                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Medals vanish in the medal rows   | The medal in a medal row has a white disc and an ink ribbon, both with an ink outline, so it reads as a medal and not as a ring                                             |
| Orange court close to bronze      | No orange court; the nearest court colour (pink) is 35.5 ΔE from bronze                                                                                                     |
| 32-character name cut on desktop  | Number columns of the wide table get 8px at left and 4px at right; the points column gets 8px at left and 12px at right; the name gets 139px on the ranking and needs 131px |
| Small "Nu" mark                   | "Nu" becomes a black sticker as large as a court sticker, and the line after the current round heading is 3px. No new copy or parts                                         |
| "Annemarij-ke" on the ladder      | No automatic hyphenation, and names under the small circles at 14px so that an 11-letter word fits the 96px column                                                          |
| `--neutral-11` and `--neutral-12` | See "Text on a page colour"                                                                                                                                                 |
| Pink one step stronger            | Yes, step 6                                                                                                                                                                 |
| Courts 3 and 4 reuse page colours | Accepted: blue and green share the hue of a page at a deeper step, on a white card with an ink outline                                                                      |

**Other choices to write down:** a status tag on a page gets the card colour as fill; the rules text gets a white sheet (colour chapter 9: no bright background behind long text); the dot before an `h2` is solid ink; avatars are white; input hover, a hovered option and a chip take the pale step 4 of the page hue (step 3 is 5.3 ΔE from the pale error fill on the pink page; step 4 is 9.2); a selected option, a checked box and a selected day are black. Keyboard focus on an option is a 3px ink ring inside it (light on a selected option); the pale fill is hover only, because it is about 1.2:1 against the list. An invalid input gets an `--error-11` outline, because `--error-9` is below 3:1 on the blue and pink pages.

**Ladder at 320px.** Three players in a row need 304px (three columns of 96px and two gaps of 8px) and the page has 288px, so the third player of a level wraps. Levels are 32px apart and the rows of one level 16px, so the wrapped player stays with its level.

**Success message.** Only inside a card, `--success-11` on `--success-3` with a check icon. On the mint page it would be 4.26:1.

**Tools.** `palette.mjs` supplies every ramp. The sample reuses the structure of the approved mock. The `prototype` skill's browser MCP is not available here, so the sample is rendered with headless Chrome. The states view at 360px is one screenshot per page colour, because one image of the whole view is too tall for Chrome.

## Recommendation

BUILD
