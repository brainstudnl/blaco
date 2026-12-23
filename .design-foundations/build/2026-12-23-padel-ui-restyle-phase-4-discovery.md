# Discovery + Design: Phase 4 - Design system and header, in code

## Artifacts Found / Current State

- DESIGN.md (locked, Mint Sticker) with one token block; JOURNEY.md with the header, page header, list, table, form and copy specs; `mocks/tournament-styled.html` as the pixel reference.
- The app loads the Lara theme from `public/themes/` through a `<link>` in `_document.tsx`; a theme toggle and two floating buttons sit in `Layout`.
- PrimeReact 10.6.6 injects its structural styles at runtime, inside `@layer primereact`. Unlayered theme rules therefore win without specificity fights. They arrive after hydration, so the theme must carry the few rules the first server render needs (hidden accessible inputs, box sizing, spinner).
- Lara also did: box sizing on everything, `.p-component` font, icon size 1rem, overlay mask colour, the whole checkbox, and all panel, table and button looks. These are replaced. Its overlay enter and exit classes come from PrimeReact itself.
- Overlays (dropdown, multiselect, calendar) are appended to `document.body`.
- `next.config.mjs` rewrites a missing player photo to `Unnamed.jpeg`, so a missing photo never fails.

## Gaps

- No tokens file, theme, font outside `public/themes`, licence text, Dutch locale, `PageHeader`, card list, prose styles or icons.
- DESIGN.md gives no look for the step buttons, chips, checkbox, calendar panel or spinner; they are derived from its button, input and shape rules.
- Two review findings need a DESIGN.md change: the "Afgerond" tag weight and the unsaved dot that shares its colour with the gold medal.

## Gate Status

DESIGN.md locked: yes. JOURNEY.md present: yes. Phases 1 and 2 done: yes.

## DW Verification

| DW-ID  | Done-When Item                                      | Status  | Evidence                                                                                              |
| ------ | --------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------- |
| DW-4.1 | Three token tiers, no hard-coded colours            | COVERED | `tokens.css` compared byte for byte with the DESIGN.md block; search for colour literals in the theme |
| DW-4.2 | States of the eight components                      | COVERED | Temporary state page driven in Chromium, screenshots of every state                                   |
| DW-4.3 | AA text, 3:1 outlines and focus                     | COVERED | Computed colours read from the running page per state, ratios calculated                              |
| DW-4.4 | Header matches its spec, no floating buttons        | COVERED | Screenshots and measured boxes at 320, 360, 768 and 1280px in the three sections                      |
| DW-4.5 | No Lara theme, no purple                            | COVERED | Every route crawled: stylesheets and computed colours checked                                         |
| DW-4.6 | Movement stops with reduced motion                  | COVERED | Computed transform and transition on hover and press with reduced motion emulated                     |
| DW-4.7 | 44px controls on a phone                            | COVERED | Every control on every route and overlay measured at 360px                                            |
| DW-4.8 | design-review-agent without open Critical and Major | COVERED | Run by the orchestrator on the screenshots and the state page delivered here                          |

**All items COVERED:** YES

## Design Decisions

- **Tiers.** `tokens.css` holds only the DESIGN.md block (global and semantic). Component tokens head the theme file and refer only to those, defined on `:root` and `[data-section]` so a section override reaches them (W3C DTCG tiering).
- **Section on `<html>`.** `_document.tsx` sets `data-section` from the route on the server, `Layout` updates it on client navigation. Body-level overlays inherit it, and there is no flash.
- **Theme.** One stylesheet, `src/styles/primereact.css`, for the classes the app renders.
- **Hover.** Only inside `@media (hover: hover)`, so it never sticks after a tap. Fills are input variables, so the winning score keeps its fill on hover.
- **Current tab.** The bar is its own pseudo element and the focus ring another, so focus cannot remove the bar (Nielsen #1, visibility of status).
- **Overlays.** As wide as their field, options wrap; the calendar is the screen minus 8px on a phone. Fade only, no scaling.
- **Avatar.** Initials under the photo. A missing photo is answered with a transparent placeholder, so initials show without console errors; a really failed image is hidden, also when it failed before hydration. `Unnamed.jpeg` then has no use.
- **Smallest DESIGN.md changes.** "Afgerond" becomes quiet text on `--neutral-4` (4.87:1, lighter than the other tags). The unsaved mark becomes an amber diamond, so it cannot read as a gold medal disc.
- **Page scope.** `PageHeader` and the card list where it is a swap of markup; match card, ranked table columns, ladder and match list layouts stay for Phases 5 and 6.

## Recommendation

BUILD

## Found during production

- The level badges on the ladder had their own hex colours; they now use the medal tokens and the ink outline.
- The ranking table was 28px too wide from 768px; number columns have less side padding there.
- The phone rules of the calendar panel sit in a max-width query, because they must beat PrimeReact's inline position on a phone only.
