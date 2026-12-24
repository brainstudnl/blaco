# Design Review: Phase 1 - Colour punch (second, independent run)

## Rendered Evidence (Step 0)

- Screenshots read: overview; ranking, tournament, ladder, players (desktop); ranking, tournament, ladder (360); states desktop and states 360 (ranking, tournaments, ladder).
- Own render: headless Chrome over CDP at 320, 360 and 1280 px, all five views, with DOM measurements (contrast per text element, overflow, control heights, name widths). The 360 px page heights match the committed screenshots.
- Surface: `mocks/colour-punch-styled.html` (high fidelity) and `DESIGN.md`.

## Assessment B - Deterministic Detector

- Command: `node <design-for-ai>/scripts/detect.mjs mocks/colour-punch-styled.html > /tmp/.../detect.json`
- Exit: 0 (ran)
- Findings: 320 (319 `nested-cards`, 1 `overused-font`)
- Opened only after Assessment A findings were frozen: YES

Both are resolved as non-defects. The `nested-cards` evidence names avatars, inputs, buttons, court stickers and pills "inside a card ancestor"; these are controls and marks in a header or match card, and the screenshots show no outlined content box inside another card, except the demo wrappers on the states page. The Inter finding is excluded by the user's colour decisions.

## Triage

- Baseline: visual and usability.
- Dispatched: color and design-systems (a token file is under review), ai-tells.
- Not applicable: data-viz (tables only), behavioral, deceptive-patterns, journey (structure is a later phase), content-design (copy is not under review).

## Cross-Pillar Findings

No Critical and no Major findings.

| Severity | Pillar         | Problem                                                                                                                                                                                                                                                                                                                                                                                | Principle                                                       | Fix                                                                                                        |
| -------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Minor    | design-systems | DESIGN.md "Direction" says "names, scores and ranks are always ink on white or on a bright fill" and "Everything you read or press is a white sticker". The winning score, the leader's initials and the main button are light on black, and ladder names sit straight on pink. The same paragraph does say black marks the winning score, so it is loose prose, not a component rule. | Single source of truth (design-systems); Nielsen #4 consistency | Say "ink on white or a bright fill, or light on black" and "Everything you press" with the black exception |
| Minor    | design-systems | Two looks for "Opgeslagen": the states card shows green text with a check on a pale green fill, every match card shows quiet grey text with a check and no fill. DESIGN.md holds both ("Success message" and the save-state table) without saying when "Opgeslagen" is which.                                                                                                          | Nielsen #4 consistency                                          | Label the demo with another success message, or state that the save state is never the success message     |
| Minor    | design-systems | The rule that grey is the quiet text on white and the neutral page "and nowhere else" is broken by the file's own pairs: grey placeholder on `--page-subtle` (4.79 to 4.97:1) and on `--error-3` (5.21:1), and the grey "Afgerond" tag on `--neutral-4`. All pass AA.                                                                                                                  | Token rules must match use (design-systems)                     | Scope the rule to quiet text straight on a page colour                                                     |
| Minor    | design-systems | "A card, an input or a table never takes a page colour as its fill", while a hovered input takes the pale page hue (`--page-subtle`). Only the role table separates "page" from "page pale".                                                                                                                                                                                           | Nielsen #4 consistency                                          | Add "at rest" or "`--page`" to the rule                                                                    |
| Minor    | usability      | A pressed or loading main button is a flat black block without shadow or gap, the look of a winning score. DESIGN.md gives the gap and the grey disabled state exactly to prevent that confusion. The state is short and the loading one has a spinner.                                                                                                                                | Norman, signifiers (1988)                                       | Accept and note it in DESIGN.md, or keep the gap ring while loading                                        |
| Minor    | usability      | DESIGN.md says every link is at least 44px high on the five sample pages; the inline "padel" link in the rules sheet on `#states` measures 20px. Inline links are exempt in WCAG 2.5.8, so only the claim is wrong.                                                                                                                                                                    | WCAG 2.5.8; accurate specification                              | Say "except links inside running text"                                                                     |

## Requirement Fulfillment

### DW-1.1

PREMISE: "DESIGN.md locked again (token block updated and the direction confirmed by the user), with no rule left that contradicts the colour decisions in the table "Colour decisions" below."

EVIDENCE: First half pending: status reads "proposed", the confirmation follows this review. Second half: the token block is identical to the one in the sample (compared token by token, no difference). Page colour per tab, white header, white cards, inputs, table and circles, black marks, main button with gap and shadow, tilted stickers repeating from court 5 and the medal rows and badges are stated as decided and render that way. No rule tells a builder to do otherwise. One descriptive sentence in "Direction" overstates "ink on white or bright" (finding 1).

VERDICT: PASS (second half); first half PENDING

### DW-1.2

PREMISE: "All text/background pairs pass WCAG AA (≥4.5:1) on each page colour, court colour, medal row and on black, including quiet and error text, verified by computed ratio."

EVIDENCE: Computed from the tokens. Ink on pages: mint 14.75, blue 14.49, pink 12.37, yellow 15.15, neutral 15.76. Quiet: 10.16, 10.17, 9.09, 10.66, 4.87. Error on page: 10.78, 10.60, 9.04, 11.08, 11.53. Courts 1 to 4: 8.54, 7.64, 10.34, 8.02. Rows: gold 11.34, silver 11.05, bronze 7.49. On black: 18.97. A sweep of every rendered text element and placeholder at 320, 360 and 1280 px found none below 4.5:1; the lowest is 4.79.

VERDICT: PASS

### DW-1.3

PREMISE: "Outlines of inputs and buttons and the focus indicator reach ≥3:1 against each page colour and against white. (Disabled controls are exempt, as in WCAG 1.4.11.)"

EVIDENCE: Ink outline and ring: 12.37 to 15.76 on the pages, 18.97 on white. Invalid input outline `--error-11`: 4.96, 4.88, 4.16, 5.10, 5.30 on the pages, 6.38 on white. The focus states show a visible double ring in all screenshots; the ring inside a selected option is light on black (18.97).

VERDICT: PASS

### DW-1.4

PREMISE: "Each pair of court colours differs by at least 20 ΔE2000 in normal vision and at least 10 in simulated deuteranopia and protanopia. For a pair below that under simulation, DESIGN.md names the second cue."

EVIDENCE: Computed (normal / deuteranopia / protanopia, Machado 2009 at full strength): 1-2 51.6/17.6/11.6; 1-3 37.5/33.7/38.9; 1-4 25.5/1.2/5.6; 2-3 80.2/15.2/36.5; 2-4 22.4/18.5/11.2; 3-4 46.5/34.7/42.8. Only 1-4 is below 10, and DESIGN.md names the court number ("Baan 1", "Baan 4") as the second cue; it is visible on every sticker.

VERDICT: PASS

### DW-1.5

PREMISE: "The sample renders at 360px and desktop width with no hard-coded colours outside the token block."

EVIDENCE: All five views render at 360 and 1280 px with scroll width equal to viewport width (also at 320). No hex, rgb, hsl, oklch or named colour and no SVG fill or stroke attribute after the token block.

VERDICT: PASS

### DW-1.6

PREMISE: "The four page colours lie within 8 points of CIE L\* of each other."

EVIDENCE: Mint 89.4, blue 88.8, pink 83.0, yellow 90.4: spread 7.4. (The neutral 404 page, 91.9, is not one of the four.)

VERDICT: PASS

### DW-1.7

PREMISE: "DESIGN.md states the choice for: the states of the main button (rest, hover, focus, pressed, disabled, loading); quiet text, links, errors and the status tag straight on a page colour; whether the rules text gets a white sheet; the fill of the dot before an h2; avatars, input hover and selected options; and the width values of the boxed ranked table."

EVIDENCE: All stated: main-button table (six states); quiet text, links, errors, tag on a page; rules on a white sheet; solid ink dot; white avatars; `--page-subtle` input hover; black selected option with check; "Ranked table" width table. Each renders. Measured name room matches the table: 150px (320), 190px (360), 139px (Ranking, desktop), 238px (tournament, desktop).

VERDICT: PASS

**All requirements met:** YES, apart from the user's confirmation (DW-1.1, pending).

## Edge cases

| Case                                          | Evidence                                                                                                                                      | Verdict |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| Text pair below AA                            | Grey is rejected on blue (4.48) and pink (3.82) for a tinted quiet colour; success green is kept off page colours; no rendered pair below 4.5 | Handled |
| Gold row on ranking and blue page             | Both render with a boxed ink outline; ink on gold 11.34                                                                                       | Handled |
| "Bezig" tag on blue page                      | White fill, `--info-11` 5.78, play icon                                                                                                       | Handled |
| Error red on pink                             | `--error-12` 9.04 with icon and bold; input outline 4.16                                                                                      | Handled |
| Court sticker against the page colour         | Sticker sits inside a white card with an ink outline and never touches the page                                                               | Handled |
| Sticker, amber mark and gold star in one card | Shown in the states card; pill, diamond and star differ in shape                                                                              | Handled |
| Success green on mint                         | Only inside a card on `--success-3` (5.00); 4.26 on mint is not used                                                                          | Handled |
| Disabled main button                          | Grey fill, grey outline, no shadow; cannot be read as a winning score                                                                         | Handled |

## Notes (non-blocking)

- Some simulated ΔE values differ from the DESIGN.md table by up to 0.4; no verdict changes.
- On the phone the white player cards look much like the input above them. They have no shadow, which follows the signature rule.
- The pale yellow hover fill reads beige, and error text on a page (`--error-12`) reads dark maroon more than red. Both pass; taste only.
- The remove mark in a multiselect chip is an icon in a pill about 31px high. If it becomes a button in the build, give it a 44px target (Fitts 1954).
- Distinctiveness: "coloured sticker sheets" is nameable and visible (colour per tab, tilted court pills, hard shadow only on pressables). Passes.
- Hover, focus and pressed were judged from the forced-state classes in the sample, not from live pointer input. Forced-colours mode is left to the build.

**Verdict: PASS** (DW-1.1 confirmation by the user pending)
