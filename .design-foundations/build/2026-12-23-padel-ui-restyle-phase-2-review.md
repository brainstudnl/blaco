# Design Review: Phase 2 - DESIGN.md and styled sample

**DESIGN-REVIEW: PASS.** All six done-when items and the three listed edge cases are met. No Critical findings, one Major, six Minor.

## Rendered evidence

- Supplied screenshots: `mocks/tournament-styled-360.png`, `mocks/tournament-styled-desktop.png`.
- Own render of `mocks/tournament-styled.html` in headless Chrome with a temporary profile, at 320, 360, 639, 640, 768 and 1280px, with keyboard focus, hover, reduced motion and greyscale. Inter loaded.

## Assessment B: deterministic detector

- Command: `node detect.mjs mocks/tournament-styled.html > <temporary dir>/detect.json`
- Exit: 0 (ran). Findings: 66 (`nested-cards` 65, `overused-font` 1).
- Opened only after Assessment A's findings were written down: yes.
- `nested-cards`: not a defect. The evidence is avatars, level numbers, inputs and buttons "inside a card ancestor" (for example `<span class="avatar"> is a card inside a card ancestor`). These are small parts and controls, not cards. No card holds another card in the render.
- `overused-font` (`overused font "Inter" as a primary face`): accepted by the owner.

## Triage

- Always on: visual and usability, including the distinctiveness check.
- Also applied: data table reading (standings).
- Not applicable: persuasion (no conversion mechanics), charts. Journey and microcopy were not reviewed beyond what the sample shows.

## Findings

| #   | Severity | Pillar         | Problem                                                                                                                                                                                                                                                                                                                                                                                               | Principle                                                          | Fix                                                                                                                                                                   |
| --- | -------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Major    | visual / table | At 640px the name column is 120px including the avatar. Every name but one wraps, and "Annemarijke van Schaijk-de Vries" renders as "Annemarij / ke van...", broken inside the word and cut off. `JOURNEY.md` says about 140px and that only a 40-character name without spaces is cut there. The ranking page adds a "Toernooien" column, so it will have less room still (inference, not rendered). | Legibility and line breaking (ch03); the table's own fit claim     | Show the full column set from 768px, or keep "Gemiddeld" and "Gewonnen" in the second line up to 767px. Then measure again and correct the figure in `JOURNEY.md`.    |
| 2   | Minor    | visual         | Hovering a winning score replaces the mint fill with the pale fill (`rgb(0,215,160)` to `rgb(217,250,234)`), because `.input:hover` outranks `.score-winner`. Hover is not limited to pointers that can hover, so on a phone it can stay after a tap. Names and stars still mark the winner.                                                                                                          | Nielsen #1 (visibility of status); DESIGN.md "Expressive moments"  | Add `.score-winner:hover { background: var(--accent-solid) }` and say so in `DESIGN.md`.                                                                              |
| 3   | Minor    | usability      | Keyboard focus on the current tab removes its 5px bar: `.tabs a:focus-visible` sets `box-shadow: none`, which is also what draws the bar. The ring and weight 800 remain.                                                                                                                                                                                                                             | Nielsen #1; `JOURNEY.md` "current link ... has a bar under it"     | `.tabs a[aria-current]:focus-visible { box-shadow: inset 0 -5px 0 var(--ink) }`                                                                                       |
| 4   | Minor    | usability      | No `scroll-padding-top` under the fixed header from 768px (computed value `auto`). Tabbing backwards at 1280 by 600 leaves focused elements at 55px and 60px from the top, with a header of 63px, so their top edge and ring are partly hidden.                                                                                                                                                       | WCAG 2.2 2.4.11 (focus not obscured); `JOURNEY.md` "Shared header" | Set `scroll-padding-top` to the header height plus 16px from 768px.                                                                                                   |
| 5   | Minor    | visual         | Avatar initials are 10px on a phone and 11px from 640px, below the smallest step `--text-xs` (12px) and not tokens.                                                                                                                                                                                                                                                                                   | Screen legibility (ch03); DESIGN.md type scale                     | Use `--text-xs` with a 28px avatar, or record the avatar size as an exception in `DESIGN.md`.                                                                         |
| 6   | Minor    | visual         | `--warning-9` and `--medal-gold` are the same value (`#e6ad00`), so the "Niet opgeslagen" dot is medal gold next to gold winner stars. `DESIGN.md` says gold appears nowhere else.                                                                                                                                                                                                                    | One colour, one meaning (ch09 colour coding); Nielsen #4           | Reword the rule to admit the shared value, or give the dot a different shape or colour in a later plan change. The words "Niet opgeslagen" already carry the meaning. |
| 7   | Minor    | visual         | "Afgerond" (ink on `--neutral-5`, 14.42:1) is much heavier than "Gepland" and "Bezig" (5.29:1 and 5.20:1 on fills that almost vanish on the page). The finished state draws the eye before the live one.                                                                                                                                                                                              | Visual hierarchy (ch07)                                            | Use `--text-secondary` for the done tag's text (check the ratio on `--neutral-5` first).                                                                              |

## Distinctiveness

Passes. The direction can be named as "flat sticker scoreboard": ink outlines, one hard shadow reserved for things you can press, ruled standings, one sport colour per section. The shadow rule is a choice a default system would not make. The outline-and-hard-shadow look on its own is a common neo-brutalist style; the restraint is what sets this apart.

## Requirement fulfillment

### DW-2.1

PREMISE: "DESIGN.md locked (token block present and direction confirmed)."
EVIDENCE: Status line reads "locked (confirmed on the user's behalf...)". The `css` block is present and its 134 declarations match the sample's token block in name, value and order.
VERDICT: PASS

### DW-2.2

PREMISE: "All text/background pairs pass WCAG AA (>=4.5:1 body, >=3:1 large), verified via `palette.mjs` or a computed ratio."
EVIDENCE: `palette.mjs` exits 0 for seeds 166.19 and 346.19, all PASS. I recomputed every row of the `DESIGN.md` contrast table from the tokens: no mismatch over 0.01. Lowest enabled text in the render at 360px: 5.20:1 ("Bezig"). Lowest text pair in the table: 4.87:1.
VERDICT: PASS

### DW-2.3

PREMISE: "Outlines of inputs and buttons and the focus indicator reach >=3:1 against adjacent colours, and focus differs from the resting outline by more than colour."
EVIDENCE: Ink outline 17.02:1 on the page and 18.97:1 on a card; error outline 3.49:1 on the page and 3.46:1 on its own fill. Real keyboard focus on button, score input, invalid input and tab shows a 3px ink ring; on outlined elements a 3px light gap makes it a double outline, and buttons lose their shadow. Disabled outlines (2.01:1) are exempt as inactive controls.
VERDICT: PASS

### DW-2.4

PREMISE: "Semantic aliases, both accents, the functional colours (`--error/success/warning/info-*`), medal colours and the type scale `--text-xs` to `--text-4xl` are defined."
EVIDENCE: All present in the token block: aliases, `--padel-*` and `--foosball-*`, `--accent-*`, steps 3, 9 and 11 of each functional colour, three medal tokens, and eight type steps from `--text-xs` to `--text-4xl`.
VERDICT: PASS

### DW-2.5

PREMISE: "The three status tags stay distinguishable from both accents and from each other without relying on colour alone."
EVIDENCE: In my greyscale render the three differ by word and icon (clock, triangle, check). They are flat, with no outline or shadow, unlike the "Nu" pill and the buttons. None uses mint or pink.
VERDICT: PASS

### DW-2.6

PREMISE: "The styled sample renders at 360px and desktop width with no hard-coded colours outside the token block."
EVIDENCE: No sideways scroll at 320, 360, 639, 640, 768 or 1280px; header 107px below 768px and 63px from 768px. A search after the end of the token block finds no hex, `rgb`, `hsl`, `oklch` or named colour, and the markup has no colour attributes.
VERDICT: PASS

**All requirements met:** YES

## Edge cases

| Case                                               | Evidence                                                                                                                                                                                                                         | Result  |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| Status colour or medal gold too close to an accent | Success green is 21 degrees from mint, so no tag or control uses it. Warning and gold are 81 degrees from mint and 99 from pink. The medals carry ink outlines and rank numbers. See finding 6 for gold against the warning dot. | Handled |
| Ink text on a vivid fill below 4.5:1               | Mint 10.34:1, pink 5.46:1. The 4.32:1 pink step 10 is not used; fills do not darken on hover.                                                                                                                                    | Handled |
| Focus ring disappearing against the ink outline    | Gap against outline 18.97:1, visible in the focus renders of button, input, invalid input and match card.                                                                                                                        | Handled |

## Notes (non-blocking)

- `--success-*` is defined but not shown in the sample.
- The sample has no placeholder, so the placeholder colour described in `DESIGN.md` is not exercised.
- The wrong-total, save-failed and loading states of the match card are not in the sample. No item here asks for them.
- `DESIGN.md` "Never" says a match card holds "never another outlined box", but avatars are outlined circles inside it. Reword to "no other card".
