# Design Review: Phase 1 - padel UI colour punch

## Rendered Evidence (Step 0)

- Screenshots: `mocks/colour-punch-styled-overview.png` and the `ranking`, `tournament`, `ladder`, `players` and `states` images, plus own headless Chrome renders of the five views at 320, 360 and 1280px.
- Surface: `mocks/colour-punch-styled.html`, hi-fi sample, and `DESIGN.md`.

## Assessment B: deterministic detector

- Command: `node <design-for-ai>/scripts/detect.mjs mocks/colour-punch-styled.html > <scratch>/detect.json`
- Exit: 0 (ran).
- Findings: 320. `nested-cards` 319 times, `overused-font` (Inter) once.
- Opened only after Assessment A findings were frozen: YES
- Resolution: the `nested-cards` hits are outlined buttons, inputs, avatars, stickers, tags and option lists, plus the demo blocks of the states view. These are controls and labels, not content cards, so they are a note. Inter is accepted by the user.

## Triage

- Baseline: visual and usability.
- Dispatched: color (page, court and medal colours), design-systems (`DESIGN.md` token contract), ai-tells.
- Not applicable: data-viz, behavioral, journey, content-design (no requirement touches them).

## Cross-pillar findings

| Severity | Pillar         | Problem                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Principle                                                                                | Fix                                                                                                                                                                              |
| -------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Critical | usability      | `DESIGN.md` "Options and chips" gives a keyboard-focused option only the `--page-subtle` fill. Against the white list that is 1.18:1 (mint), 1.20:1 (blue, yellow), 1.22:1 (pink) and 1.12:1 (neutral). This also contradicts "Focus: one rule for every focusable element". `src/styles/primereact.css` now draws an inside ink ring on `.p-dropdown-item.p-focus` and focused multiselect items, so a build that follows the law would remove it. The sample shows rest, hover and selected, but no focused option. | WCAG 2.2 SC 2.4.7 and 1.4.11; Nielsen #1 visibility of status                            | Split the sentence: hover is the pale fill; keyboard focus adds the 3px ink ring drawn inside the option (negative offset, as on tabs). Add a focused option to the states view. |
| Minor    | design-systems | The `h2` dot is solid ink, the same value as `--strong`. "Black is for what counts" calls its six uses the complete list and says a decorative part is not black, and "Never" bans black on anything not listed. A checked box and a selected day are black too and are not in the list.                                                                                                                                                                                                                              | Single source of truth for token roles (design-systems)                                  | Name the dot as ink (text colour), not `--strong`, and add it as an exception; add checked box and selected day to the list.                                                     |
| Minor    | visual         | From 768px the Points column has 0px left padding, but the `DESIGN.md` width table says 8px. `.ranked .points` overrides the cell padding. At 1280px "Gemiddeld" and "Punten" are 4px apart and read as one header; the other headers are 12px apart.                                                                                                                                                                                                                                                                 | Gestalt proximity; contract and sample must agree                                        | Set `padding-left: var(--table-cell-x)` for `.ranked .points` in the 768px media query.                                                                                          |
| Minor    | evidence       | `mocks/colour-punch-styled-states-360.png` is broken past 16384 device pixels: it repeats the header and the mint band, and loses the end of the yellow band and the neutral band. The page itself renders correctly.                                                                                                                                                                                                                                                                                                 | Evidence must show the named artifact                                                    | Capture at device scale 1, or in parts.                                                                                                                                          |
| Minor    | color          | `DESIGN.md` says "Grey passes on white only", but `--neutral-11` is 4.56:1 on mint and 4.87:1 on neutral, and it is the quiet text of the neutral page. "Court colours are strong, page colours are soft" does not fit lilac (L\* 83.9, pink page 83.0).                                                                                                                                                                                                                                                              | Accurate contract (design-systems)                                                       | Say "grey fails on pink, blue and yellow" and keep grey as the neutral-page exception; soften the court sentence.                                                                |
| Minor    | visual         | The white medal in ranks 1 to 3 (ribbon trapezoid on a circle) reads like a kettlebell at 18 by 22px. Rank number and row colour still carry the meaning.                                                                                                                                                                                                                                                                                                                                                             | Nielsen #2 match with the real world                                                     | Use two visible ribbon tails or a wider disc.                                                                                                                                    |
| Minor    | usability      | At 320px a ladder level of three wraps to 2 + 1, so the third player looks like a level of its own. Only the badge number and a 16px against 24px gap tell them apart. At 360px all three fit.                                                                                                                                                                                                                                                                                                                        | Gestalt proximity                                                                        | Widen the difference between the gap inside a level and between levels.                                                                                                          |
| Note     | detector       | `<span class="avatar"> is a card inside a card ancestor` (and 318 similar).                                                                                                                                                                                                                                                                                                                                                                                                                                           | ai-tells nested cards, justified: outlined controls and labels are the sticker direction | None.                                                                                                                                                                            |
| Note     | detector       | `overused font "Inter" as a primary face`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Accepted by the user                                                                     | None.                                                                                                                                                                            |

Distinctiveness (ai-tells CHECKER): passes. The direction can be named as "flat sticker sheets, ink outlines": one flat colour per tab, tilted court stickers and a hard shadow are choices a generic system would not make.

## Requirement fulfillment

### DW-1.1

PREMISE: "DESIGN.md locked again (token block updated and the direction confirmed by the user), with no rule left that contradicts the colour decisions in the table "Colour decisions""
EVIDENCE: The token block in `DESIGN.md` and in the sample match value for value (script comparison, no differences). Page colours, white header and stickers, black winner, main button, "Nu" and level 1, the gap and shadow, four courts repeating from 5, and gold, silver and bronze rows and badges are all stated and rendered. No rule contradicts the user's table. The internal inconsistencies above (black list, grey sentence) do not reverse any decision. User confirmation: pending.
VERDICT: PASS for the second half; first half pending.

### DW-1.2

PREMISE: "All text/background pairs pass WCAG AA (≥4.5:1) on each page colour, court colour, medal row and on black, including quiet and error text, verified by computed ratio."
EVIDENCE: Computed from the tokens. Ink / quiet / error on page: mint 14.75 / 10.16 / 10.78, blue 14.49 / 10.17 / 10.60, pink 12.37 / 9.09 / 9.04, yellow 14.46 / 10.18 / 10.57, neutral 15.76 / 4.87 / 11.53. Ink on courts 10.00, 6.11, 8.90, 12.67; on gold 9.53, silver 11.05, bronze 7.49; light on black 18.97. A sweep of every rendered text element at 360 and 1280px found none below 4.5:1 (lowest 4.87, disabled main button).
VERDICT: PASS

### DW-1.3

PREMISE: "Outlines of inputs and buttons and the focus indicator reach ≥3:1 against each page colour and against white."
EVIDENCE: Ink outline and ring: 14.75, 14.49, 12.37, 14.46, 15.76 on the pages and 18.97 on white. Invalid outline at least 4.16. But the focus indicator specified for a keyboard-focused option is a fill of 1.12 to 1.22:1 against white. Disabled outlines are 1.46 to 1.86 on pages and 2.24 on white; WCAG 1.4.11 exempts inactive controls and `DESIGN.md` says so, so they do not count here.
VERDICT: FAIL

### DW-1.4

PREMISE: "Each pair of court colours differs by at least 20 ΔE2000 in normal vision and at least 10 in simulated deuteranopia and protanopia. For a pair below that under simulation, DESIGN.md names the second cue."
EVIDENCE: Computed (Machado 2009), normal / deutan / protan: 1-2 86.5 / 55.7 / 63.9; 1-3 30.8 / 31.9 / 24.7; 1-4 53.0 / 47.9 / 47.9; 2-3 50.7 / 19.2 / 36.9; 2-4 31.3 / 16.1 / 25.7; 3-4 33.1 / 16.5 / 23.2. All meet the targets; the number on the sticker is a second cue anyway. A few figures in `DESIGN.md` differ by up to 0.8.
VERDICT: PASS

### DW-1.5

PREMISE: "The sample renders at 360px and desktop width with no hard-coded colours outside the token block."
EVIDENCE: At 320, 360 and 1280px the scroll width equals the viewport on all five views. After the token block there is no hex value and no colour function; the named-colour matches are all `var()` token names. Computed colours in the render all come from tokens. Every button and input is at least 44px high.
VERDICT: PASS

### DW-1.6

PREMISE: "The four page colours lie within 8 points of CIE L\* of each other."
EVIDENCE: Mint 89.41, blue 88.76, pink 82.98, yellow 88.67: spread 6.43. The neutral 404 colour (91.93) is not one of the four tab colours.
VERDICT: PASS

### DW-1.7

PREMISE: "DESIGN.md states the choice for: the states of the main button (rest, hover, focus, pressed, disabled, loading); quiet text, links, errors and the status tag straight on a page colour; whether the rules text gets a white sheet; the fill of the dot before an h2; avatars, input hover and selected options; and the width values of the boxed ranked table."
EVIDENCE: "Main button" table has all six states. "Decisions and open questions" and "Components" state quiet text, links, errors, status tag, rules sheet (white), dot (ink), avatars (white), input hover (`--page-subtle`) and selected option (black). "Ranked table" gives the widths. One value (Points left padding) differs from the sample, see findings.
VERDICT: PASS

## Edge cases

| Case                                                  | Result  | Evidence                                                                                                                                                                                             |
| ----------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A text pair below AA                                  | Handled | Functional step 11 is kept off page colours (success-11 is 4.26 on mint and 3.57 on pink; error-11 4.16 on pink); the dark error token is used instead. Target unchanged.                            |
| Gold row on the ranking page and on the blue page     | Handled | Both rendered; ink on gold 9.53, 3px ink box outline against the page.                                                                                                                               |
| "Bezig" tag on the blue page                          | Handled | White tag, 5.78:1, with play icon and word.                                                                                                                                                          |
| Error red on pink                                     | Handled | `--error-12`, 9.04:1 on the page; rendered in the states view.                                                                                                                                       |
| Court sticker against the page colour behind the card | Handled | Stickers sit on the white card, inside its 3px outline, with their own 2px outline.                                                                                                                  |
| Sticker, amber unsaved mark and gold star in one card | Handled | Not in the sample as shipped; rendered in a scratch copy. Pill, diamond with words and star differ in shape and position.                                                                            |
| Success green on the mint page                        | Handled | By rule: success is used on a card only (5.48:1). The sample renders no success message.                                                                                                             |
| Disabled main button                                  | Handled | Grey fill and grey outline, no shadow, so not a winning score; text 4.87:1. On the neutral page its fill equals the page (1.00:1) and only the outline (1.86:1) and text show; exempt, worth a look. |

**All requirements met:** NO (DW-1.3; DW-1.1 confirmation pending).

## Notes (non-blocking)

- The detector's output is noisy for this direction and added no defect.
- The contract widths measured per name in `DESIGN.md` were not re-measured.

## Issues

1. Keyboard-focused option has no indicator of 3:1 or more. Critical / usability / WCAG 2.4.7 and 1.4.11. Fix: keep the inside ink ring on focused options in `DESIGN.md` and show it in the states view.

**Verdict: FAIL (blocker: DW-1.3, keyboard-focused option)**
