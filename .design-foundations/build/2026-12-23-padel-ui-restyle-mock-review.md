# Design Review: tournament detail wireframe

**Verdict: PASS.** All three requirements are met. No Critical findings, 2 Major, 6 Minor.

## Rendered Evidence (Step 0)

- Screenshots: `mocks/tournament-wireframe-360.png` and `mocks/tournament-wireframe-desktop.png`, both read.
- Surface: `mocks/tournament-wireframe.html`, also rendered in headless Chromium at 320, 360, 640, 700, 767, 768 and 1280px to measure overflow, target sizes and contrast.

## Assessment B: Deterministic Detector

- Command: `node /Users/mathijs/.claude/skills/design-for-ai/scripts/detect.mjs mocks/tournament-wireframe.html`, redirected to a temporary file
- Exit: 0 (ran)
- Findings: 5 (`nested-cards` 4 times, `overused-font` once)
- Opened only after Assessment A findings were frozen: YES

## Triage

- Baseline (always on): visual and usability
- Also applied: `data-viz` (the standings table encodes numbers) and `content-design` (real Dutch labels)
- Not applicable: `journey` (a single page), `behavioral` and `deceptive-patterns` (no persuasion)

## Cross-Pillar Findings

### Critical

None.

### Major

| ID  | Pillar    | Problem                                                                                                                                                                                                                                                        | Principle                                                                   | Fix                                                                                                                                                             |
| --- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1  | usability | The save state of a match is unclear. Baan 1 counts in the standings and Baan 2 does not, yet both show filled, identical, editable score boxes. Baan 2 has a save button but no "not saved" cue. Baan 1 looks editable but shows no way to save a correction. | Nielsen #1 visibility of system status; Norman, signifiers                  | Show a saved result as text with an edit action, or label the state on each card and show the save button once a value changes.                                 |
| M2  | usability | On a phone, score entry comes after the full standings. At 360px the Baan 2 card starts 1201px down, more than one and a half screens on a 740px-high viewport, and there is no shortcut to it.                                                                | Fitts's law (1954), travel cost to the target; Nielsen #7 efficiency of use | Put the current round above the standings while the tournament is running, or add a jump link to it. This assumes entering scores is the main task during play. |

### Minor

| ID  | Pillar         | Problem                                                                                                                                                                              | Principle                                        | Fix                                                                       |
| --- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------- |
| m1  | usability      | At 320px the page scrolls sideways: it is 341px wide because the standings table does not fit. This is outside DW-MOCK.3, which names 360px.                                         | WCAG 2.2 SC 1.4.10 Reflow                        | Shorten the column headers or drop a column at the narrowest widths.      |
| m2  | usability      | The "Bezig" status has a border and corner radius like a control and sits next to a real link, so it reads as a button.                                                              | Norman, false affordance; Nielsen #4 consistency | Use a borderless or filled tag, or plain text.                            |
| m3  | data-viz       | Saldo and Gemiddeld disappear at 640px and below with no hint that they exist.                                                                                                       | Nielsen #6 recognition rather than recall        | Offer them in a row detail, or confirm that phone users do not need them. |
| m4  | visual         | At 360px six of the nine names in the standings wrap, one of them to three lines, while the initials circle and two wide count headers take up the space. Row heights become uneven. | Data-ink ratio (Tufte, 1983)                     | Drop the circle in the phone table or shorten "Gespeeld" and "Gewonnen".  |
| m5  | visual         | Small text uses 11, 12, 13, 14, 15 and 16px, steps too close to signal rank. The initials are only 11px.                                                                             | Type size steps of about 25% (ch07)              | Reduce to two or three small sizes.                                       |
| m6  | content-design | The page says "1 van 18 gespeeld" but shows only the two matches of Ronde 1, with no sign of where the other rounds are.                                                             | Nielsen #1 visibility of system status           | Show how later rounds appear, for example as collapsed headings.          |

### Detector hits, resolved

| Rule                                      | Evidence                                                                                    | Resolution                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `nested-cards` (4 times, shipped as high) | `<input class="score score-a"> is a card inside a card ancestor` and the same for `score-b` | False positive. These are bordered text inputs in a form card, not cards. |
| `overused-font` (shipped as medium)       | `overused font "Inter" as a primary face`                                                   | Not counted: the owner chose Inter.                                       |

## Requirement Fulfillment

### DW-MOCK.1

PREMISE: "the mock renders a viewable surface for the named page (a tournament detail page with the shared header)."
EVIDENCE: Renders at every width tested. It shows the header with brand, "Nieuw toernooi" and four navigation links, then the tournament title, status, standings and Ronde 1.
VERDICT: PASS

### DW-MOCK.2

PREMISE: "it is a wireframe: greyscale, flagged as such, with sound structure and sufficient text and control contrast."
EVIDENCE: Every computed text, background and border colour is a neutral grey, black or white. A banner reads "Wireframe in grijstinten, nog geen vormgeving". Headings run h1, h2, h3, the table has column headers, and the inputs have labels. The lowest text contrast is 4.69:1 (initials, 11px); other text is 5.68:1 or higher. The input border is 4.23:1 against the card, above the 3:1 needed for controls.
VERDICT: PASS

### DW-MOCK.3

PREMISE: "at 360px wide there is no horizontal scrolling, "Toernooien" in the navigation stays on one line, and links, buttons and inputs are at least 44px high."
EVIDENCE: At 360px the scroll width equals the viewport width (360) and nothing extends past the right edge. "Toernooien" occupies one line. Heights: navigation links 48px, inputs 48px, brand link, "Nieuw toernooi", "Spelregels" and "Opslaan" 44px.
VERDICT: PASS

**All requirements met:** YES

## Notes (non-blocking)

- Distinctiveness was not judged as a failure. DW-MOCK.2 asks for an unstyled greyscale wireframe, so this mock cannot show an aesthetic direction. Judge that on the styled version.
- The sticky header is 102px high on a phone and no `scroll-padding-top` is set. It could cover a focused field or a jump target; this was not tested.
- Error, empty and finished-tournament states are not shown. No requirement asks for them.
- This is a heuristic review. It finds likely problems and does not replace testing with users.
