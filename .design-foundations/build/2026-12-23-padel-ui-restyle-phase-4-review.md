# Design Review: Phase 4 - Shared theme, components and header

## Rendered Evidence (Step 0)

- Screenshots: captured to a temp directory outside the repo (`/tmp/blaco-review-jVaJ/`) at 360px and 1280px, full page, for /, /tournaments, /tournaments/2, /tournaments/create, /rules, /players, /ladder, /ladder/matches/create and an unknown path. The players overlay was opened at 360px.
- Browser: own headless Chrome on port 9334 with a temp profile, closed after the review. /zz-states was used only to inspect states and is not reported as a finding.
- Surface: shared theme, components and header at 360px and 1280px. Page-specific layout (match cards, standings on a phone, ladder rows, played matches) is out of scope and not judged.
- Measurements added in this pass: contrast of every state on /zz-states (all three sections), fixed-header focus check at 1280x500, header geometry on /players at 360 and 1280, live hover and press on the create form, and a token diff.

## Assessment B: Deterministic detector

- Command: `node /Users/mathijs/.claude/skills/design-for-ai/scripts/detect.mjs <rendered t2> <rendered create>` with stdout to `detect-final.json` in the temp directory.
- Exit: 0 (ran).
- Input note: a first run used the server HTML, which has no stylesheet links (Next dev injects CSS at runtime), so it was not valid and was superseded. The final run used the rendered DOM, with 21 and 16 inline style blocks.
- Findings: 115 total. 113 `nested-cards` (high) and 2 `overused-font` (medium).
- Opened only after Assessment A findings were frozen: YES.

## Triage

- Baseline (always-on): visual + usability.
- Dispatched: visual (`design-dna`, `checklists`, ai-tells distinctiveness) and usability (Nielsen 10, 0-4 severity). Interaction and motion doctrine for states and reduced motion. Responsive doctrine for the 360px checks. Design-systems doctrine for the token tiers.
- Not applicable: data-viz (no charts), content-design (microcopy out of scope), journey (page sequence out of scope), behavioral (no persuasion surface).
- Deferred: none.

## Cross-Pillar Findings (ONE ranked report)

| Severity | Pillar          | Problem                                                                                                                                                                                                                                                                                                                                                             | Principle                                                                                                                                         | Fix                                                                                             |
| -------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Major    | visual / states | Primary button in the foosball and neutral sections does not move on hover or press. On /zz-states at 1280px, the foosball primary (`box-shadow` 4px, `transform: none` on hover) and the neutral primary are unchanged on hover, and on press only the shadow changes for padel. The padel primary moves on hover (shadow 5px, transform `matrix(1,0,0,1,-1,-1)`). | DESIGN.md "Signature move": every pressable element lifts 1px on hover and moves onto its shadow on press. Nielsen #1 visibility of system status | Apply the hover and press rules to the primary button in every section, not only the padel one. |
| Minor    | detector        | `nested-cards` on 113 elements (buttons, inputs, avatars) inside the match card on /tournaments/2, and on 3 elements on /tournaments/create. DESIGN.md allows a match card to hold inputs and a button.                                                                                                                                                             | DESIGN.md "Never": a match card holds inputs and a button; Gestalt containment                                                                    | Register-justified. Note only. Tighten the rule to exempt controls inside a card.               |
| Minor    | detector        | `overused-font` on Inter (2 hits). The owner accepted Inter for all text in advance.                                                                                                                                                                                                                                                                                | Owner decision                                                                                                                                    | Note only.                                                                                      |
| Minor    | visual          | Dropdown inner label is 29px high inside a 48px control. The outer control passes 44px.                                                                                                                                                                                                                                                                             | WCAG 2.5.8 applies to the control, not the inner label                                                                                            | Note only.                                                                                      |
| Minor    | visual          | On /ladder at 360px the crown sits close to the intro paragraph.                                                                                                                                                                                                                                                                                                    | Gestalt proximity                                                                                                                                 | Page-specific layout, out of scope. Note only.                                                  |

Nothing on the rendered surface is a Critical defect. The distinctiveness check passes: thick ink outlines, one hard shadow on pressable things, flat fills on paper, mint for padel and pink for foosball.

## Measurements (this pass)

### Contrast on /zz-states, all sections (item 1)

- Text pairs measured: 423. Pairs below 4.5:1 with the disabled and loading states excluded: 0.
- Lowest text ratio per component (non-disabled):
  - padel button 10.34:1 (ink on padel-9); foosball button 5.46:1 (on-solid ink on foosball-9).
  - padel and foosball button-secondary and button-link 17.02:1; neutral equivalents 17.02:1.
  - inputtext 5.73:1 (error message `#a93433` on the page); inputnumber, dropdown, calendar 16.87:1 on the error pale.
  - multiselect 15.76:1 (neutral chip on neutral-4).
- Outline and focus pairs measured: 117. Below 3:1 with disabled excluded: 12, all on `button-link` rows. Those are the default border of a link-style button, which is the page colour, so it is not a control edge and not a requirement. Excluded.
- Lowest outline per component: inputtext, dropdown and multiselect 3.49:1 (error outline `#ff002b` on the page, passes 3:1); button 17.02:1 (ink on page); focus ring is solid 3px ink on the page, at 17.0:1 or more.
- Disabled states were excluded as the brief asks.

### Fixed header at 1280x500 (item 2)

- Pages: /tournaments/2, /tournaments/create, /ladder/matches/create. Tab and Shift+Tab, 160 presses each direction, which cycled through every focusable control (the focus returns to the document between cycles).
- Result: 0 focused controls with a top above the header bottom in any of the six runs. Header links were excluded as asked.
- Not exercised: the 360px phone header, which scrolls away with the page per JOURNEY.md.

### /players header (item 3)

- 360px: header 107px high; row 1 has the name (y 8, 44px high) and the button "Nieuw toernooi" at x 210, width 134, height 44, on the right; row 2 has the four tabs at 48px high (y 56). Matches JOURNEY.md.
- 1280px: header 63px high, sticky, one row. The visible button is at x 870, y 6, 134 by 44, on the right; tabs 60px high. Matches JOURNEY.md.
- Colour of the /players header button was not sampled separately; the header is the same component on every page.

### Live hover and press on the create form (item 4)

- Name input: hover `#fcfdfc` becomes `#d9faea`; focus outline solid 3px.
- Multiselect root: hover `#fcfdfc` becomes `#d9faea`.
- Dropdown root: hover `#fcfdfc` becomes `#d9faea`.
- InputNumber (Rondes) input: hover `#fcfdfc` becomes `#d9faea`.
- The earlier "no change" readings for dropdown, multiselect and inputnumber were a probe error (the first control matched was the disabled Banen field, or a wrapper), not a product defect.

### Token diff (DW-4.1)

- `DESIGN.md` `:root` block: 126 custom properties. `src/styles/tokens.css`: all 126 match exactly. Accent defaults are padel on `:root`, and neutral and foosball are set by `[data-section]`, as DESIGN.md says.

## Requirement Fulfillment

### DW-4.1

PREMISE: "Token coverage: global, semantic and component tiers resolve to DESIGN.md values, with no hard-coded colours in the theme or shared components (src/styles/\*.css, src/components). src/styles/tokens.css is where values belong; no-photo.png and crown.svg are assets."
EVIDENCE: Grep of src/styles (except tokens.css) and src/components for hex, rgb() and hsl() literals returns none; primereact.css has 0 literals. Token diff: 126 of 126 DESIGN.md custom properties equal the tokens.css values. Computed-colour scan on /tournaments/create, /ladder and / finds 0 purple-hue colours.
VERDICT: PASS

### DW-4.2

PREMISE: "Each of the eight PrimeReact components (Button, InputText, InputNumber, Dropdown, MultiSelect, Calendar, DataTable, Tag) shows designed default, hover, focus, pressed and disabled states, plus loading and error where the component has them."
EVIDENCE: Computed styles on /zz-states, 1280px. Primary button (foosball, index 8): hover box-shadow unchanged at 4px, transform `none`; neutral primary (index 16): same. Padel primary (index 0): hover shadow 5px and transform `matrix(1,0,0,1,-1,-1)`. Secondary buttons: hover and press change shadow and transform in padel, foosball and neutral. Inputs: hover fill change confirmed live on the create form (`#fcfdfc` to `#d9faea`) for InputText, InputNumber, Dropdown and MultiSelect. Focus: focus-visible on inputs and buttons changes the outline to solid 3px. Disabled differs from default for the button and input rows.
VERDICT: FAIL. The primary button in the foosball and neutral sections does not show hover or pressed movement (measured: shadow 4px and transform `none` on hover for both). Per-component computed capture of pressed on DataTable and Tag was not done, so those two are not confirmed.

### DW-4.3

PREMISE: "All of those states pass WCAG AA text contrast (disabled excepted) and ≥3:1 for outlines and focus."
EVIDENCE: Computed contrast on /zz-states, all three sections. Text pairs measured: 423; below 4.5:1 (non-disabled): 0. Lowest text per component: padel button 10.34:1, foosball button 5.46:1, inputtext error text 5.73:1, neutral multiselect 15.76:1. Outline pairs: 117; below 3:1 (non-disabled): 12, all on link-style button borders that equal the page colour, which are not control edges. Lowest real control outline: 3.49:1 (error red on the page), which passes 3:1.
VERDICT: PASS

### DW-4.4

PREMISE: "The rendered header matches its page spec (JOURNEY.md "Shared header") at 360px and desktop width in all three sections, and no floating buttons remain."
EVIDENCE: /players at 360px: header 107px high; name and 44px button on row 1 (button x 210, width 134, height 44); four tabs 48px on row 2. /players at 1280px: header 63px, sticky; button at x 870, y 6, 134 by 44; tabs 60px. /tournaments/create (padel), /ladder ("Wedstrijd registreren", foosball) and /players (neutral) are captured. No theme toggle or floating button on any captured page.
VERDICT: PASS

### DW-4.5

PREMISE: "No rendered page loads the Lara theme or shows its purple."
EVIDENCE: No stylesheet link matching lara or theme on /tournaments/create. Computed-colour scan on /tournaments/create, /ladder and / reports 0 purple-hue colours. Source has no Lara theme file.
VERDICT: PASS

### DW-4.6

PREMISE: "Hover and press movement stops under `prefers-reduced-motion`."
EVIDENCE: With reduced motion emulated, a header link has computed `transform: none` on hover and on press, and `transition-duration: 0s` on every button, link and input (0 elements with transitions). Without it, the same link moved to `matrix(1, 0, 0, 1, -1, -1)` with 0.08s transitions. The shadow still changes at once, as DESIGN.md allows.
VERDICT: PASS

### DW-4.7

PREMISE: "On a phone every control is at least 44px high, including the step buttons of InputNumber and the options in overlays."
EVIDENCE: At 360px, a measurement of all buttons, links, inputs and overlay items finds one sub-44px box: the dropdown inner label (29px) inside a 48px control. InputNumber step buttons measure 48px. MultiSelect options measure 44px. The overlay panel is 328px wide on a 360px screen.
VERDICT: PASS

### DW-4.8

PREMISE: "no Critical findings; Major findings are reported for a decision."
EVIDENCE: No Critical finding. One Major (the primary button hover and press defect, DW-4.2) is reported above.
VERDICT: PASS

**All requirements met:** NO. DW-4.2 FAILS on the measured hover and press defect.

## Edge cases

- Overlay wider than a 360px screen: PASS. Panel 328px wide, options 44px, long names wrap.
- Long names as chips in MultiSelect: PASS (visual). Names wrap inside the chip; no truncation.
- Disabled InputNumber buttons: PASS (visual). Disabled step buttons show the disabled fill and outline with no shadow.
- Loading buttons: PASS (visual). A spinner sits before the label on Button and MultiSelect.
- Keyboard focus inside overlays: PASS. Tab from the MultiSelect filter moves focus to the close button, which shows the double ring.
- Sticky header covering a focused field: PASS at 1280x500 on /tournaments/2, /tournaments/create and /ladder/matches/create. 0 focused controls above the header bottom in 6 tab runs. The 360px phone header scrolls away and was not tested for this edge.
- Reduced motion: PASS (see DW-4.6).

## Notes (non-blocking)

- /zz-states is a temporary inspection page and is not reported as a finding.
- Link-style buttons (`button-link`) have no visible border; their 12 sub-3:1 "outline" pairs are excluded as non-control edges.
- Hover and press on the DataTable and Tag rows were not captured per component in this pass.
- The first detector run used server HTML without CSS and was discarded; the reported run used the rendered DOM.

## Issues (if FAIL)

1. Primary button in the foosball and neutral sections has no hover or press movement (computed: box-shadow 4px and transform `none` on hover) — Major / visual states / DESIGN.md "Signature move", Nielsen #1 / Give the primary button in every section the same hover (`transform` -1px, shadow 5px) and press (translate onto shadow, shadow 0) as the padel primary.

**Verdict: FAIL — DW-4.2 (measured primary-button hover and press defect in two sections). No Critical findings.**
