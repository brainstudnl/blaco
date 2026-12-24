# Design: Sticker Sheets

**Date:** 2026-12-23 · **Status:** locked (confirmed by the user on 2026-12-23)
**Archetype:** Jester, with the Everyman's familiarity · **Register:** calm structure for tables and forms · expressive at: the page colour, the score in a match card, the court sticker, the medal rows, the press of a button
**Grounding:** a book of coloured sticker sheets, one sheet per tab, with white stickers on each
**DNA:** Playful Geometric + composition from the Ledger Grid · **Dominant axis:** colour (one flat colour per page) on a composition of fat ink outlines
**Composition:** dealt (Playful Geometric × Ledger Grid, variance 2 of 10, seed `blaco|2026-12-23|0`, hand 4 of 5, ledger in `.design-foundations/used-dna.json`)
**Pins:** family=playful-geometric, discipline=ledger-grid, signature=hard-offset-shadow, chroma=vivid (user, 2026-12-23). Font: Inter for all text (user). Light theme only (user). One colour per page, white stickers and solid black for what counts (user). Hue of the neutral base: dealt, 166.19.

This file is the law for colour, type, shape, depth, spacing, motion and focus. A later phase that cannot meet a requirement with these values goes back to the plan; it does not change a value here. Page structure is in `JOURNEY.md`.

The sample is `mocks/colour-punch-styled.html`. Open it with `#ranking`, `#tournament`, `#ladder`, `#players` or `#states`. Screenshots are `mocks/colour-punch-styled-<page>-360.png` and `-desktop.png` for the four pages, `mocks/colour-punch-styled-states-desktop.png` and `-states-360-<page colour>.png` (one per page colour) for the states, and `mocks/colour-punch-styled-overview.png` with the four phones side by side. The sample takes every colour from the token block below.

## Direction

A scoreboard that looks like a book of sticker sheets. Every tab has its own flat, bright page colour, so you can tell where you are from the background. Cards, tables and controls are white stickers with a thick ink outline on that page. Solid black marks what counts: the winning score, the main button, the current round and the leader of the ladder. It serves colleagues who enter scores on a phone at the court, so names, scores and ranks are ink on white or on a bright fill, except where solid black marks them.

| Tab        | Pages                                                                                       | Page colour |
| ---------- | ------------------------------------------------------------------------------------------- | ----------- |
| Ranglijst  | `/`                                                                                         | Mint        |
| Toernooien | `/tournaments`, `/tournaments/[id]`, `/tournaments/create`, `/rules`                        | Sky blue    |
| Ladder     | `/ladder`, `/ladder/matches`, `/ladder/matches/create`, `/ladder/rules`, `/ladder/settings` | Pink        |
| Spelers    | `/players`                                                                                  | Yellow      |
| none       | 404                                                                                         | Neutral     |

Colour says which page you are on. It does not say which format: the ranking and a tournament both belong to the tournaments and have different colours.

## Signature move

Every element you can press (a button, a link that looks like a button, a linked card) has one hard shadow: 4px right and 4px down, in ink, without blur. On hover it lifts 1px. When pressed it moves onto its shadow. **Nothing else has a shadow.** A match card, an input, a tag, a court sticker and a table are flat. So a shadow always means "you can press this".

The main button is black, and an ink shadow would merge with it. So its shadow starts with a 2px gap in the card colour, and the ink follows after the gap. That gap also keeps the button apart from the winning score, which is a flat black block.

## Expressive moments

- **The page colour.** Switching tabs changes the whole background.
- **The score.** Score inputs hold the largest numerals on the page (24px, weight 900, tabular). The winning stored score is black with light numerals.
- **The court sticker.** "Baan 1", or the word of the tournament's venue such as "Tafel 1", is a pill in the colour of its court (blue, pink, green or violet), tilted 4 degrees. A court keeps its colour in every round.
- **Medals and crown.** The rows of ranks 1 to 3 in a ranked table are gold, silver and bronze. On the ladder, the leader has a black circle and a gold crown, and the number badges of levels 1 to 3 are gold, silver and bronze.
- **The press.** The button lands on its shadow in 80ms.

Everything else stays calm: no decoration in forms, tables or running text.

## Colour roles

| Role           | Token                                                        | Use                                                                                                                                                                |
| -------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Page           | `--page`                                                     | The background of the page, behind everything                                                                                                                      |
| Page pale      | `--page-subtle`                                              | A hovered input, a hovered option, a chip in a multiselect                                                                                                         |
| Text on a page | `--page-text`, `--page-text-quiet`, `--page-text-error`      | Headings and body text; intro, meta line and "Rust:" line; an error message that sits straight on the page                                                         |
| Card and input | `--surface`                                                  | Cards, inputs, the ranked table, the rules sheet, ladder circles, avatars, default buttons, the header                                                             |
| Ink            | `--ink`, `--text`, `--outline`, `--rule`                     | Main text on a card, all outlines, all lines, the shadow                                                                                                           |
| Text on a card | `--text-secondary`, `--text-error`                           | Meta lines, counts, placeholders, the save state; an error message inside a card                                                                                   |
| Strong         | `--strong`, `--on-strong`                                    | Main button, winning score, "Nu", the circle of ladder level 1, the bar of the current tab, and what is selected: a selected option, a checked box, a selected day |
| Court          | `--court-1` to `--court-4`, `--court-text`                   | The "Baan n" sticker. Court 5 uses the colour of court 1, court 6 that of court 2, and so on                                                                       |
| Medal          | `--medal-gold`, `-silver`, `-bronze`                         | The winner star, the crown, the number badge of ladder levels 1 to 3                                                                                               |
| Medal row      | `--row-gold`, `-silver`, `-bronze`, `--row-text`             | The table rows of ranks 1 to 3. Row gold is a brighter gold than the gold of the small marks                                                                       |
| Functional     | `--error-*`, `--success-*`, `--warning-*`, `--info-*`        | Step 3 as pale fill, step 11 as text and as the outline of an invalid input, step 9 only for icons                                                                 |
| Status tag     | `--status-*-bg`, `--status-*-text`, `--status-on-page-bg`    | The tags "Gepland", "Bezig" and "Afgerond"                                                                                                                         |
| Disabled       | `--surface-disabled`, `--text-disabled`, `--border-disabled` | A disabled button or input                                                                                                                                         |

Components read these role tokens only. They never read a ramp step such as `--mint-5` or `--neutral-4`.

Rules:

- **The page has the colour, the stickers are white.** A card, an input or a table never takes a page colour as its fill. Only the hover fill of an input or option is a pale step of that colour.
- **One page colour per page.** `Layout` sets `data-page` to `ranking`, `tournaments`, `ladder` or `players` once per route, on the root element. Without it the page is neutral. Components read `--page-*` and never ask which page they are on.
- **The header is white on every page**, including its button. The bar under the current tab is black.
- **Text on a colour is ink.** This holds for court stickers, medal rows and level badges. Quiet text is not used on them.
- **Light text only on black.** `--on-strong` on `--strong` is the only light text in the app.
- **Black is for what counts and for what is selected.** The `--strong` fill has eight uses, and the "Strong" row above lists them all. A tag or a card is never black. Ink is also the colour of text, outlines and lines, so three small parts are ink without being a `--strong` fill: the dot before an `h2`, the ribbon of the medal, and icons in ink text.
- **A fill does not change on hover.** Hover moves a button and tints an input; a black fill stays black.
- **Straight on a page colour, text has three colours:** ink, the quiet colour of that page, and the dark error red. Functional step 11 (`--error-11`, `--success-11`, `--warning-11`, `--info-11`) is only used on a card or on its own pale fill, because it is below 4.5:1 on the pink page.
- **Quiet text on a page is tinted, not grey.** It is the darkest step of the page's own hue: dark green on mint, navy on blue, plum on pink, olive on yellow. Grey (`--neutral-11`) is below 4.5:1 on the blue page (4.48:1) and the pink page (3.82:1) and only just above it on mint (4.56:1) and yellow (4.68:1). So of the page colours, grey is only used on the neutral one (4.87:1). It is also the quiet text on white, the placeholder in a hovered or invalid input, and the text of the "Afgerond" tag.
- **Court colours are strong, page colours are soft.** The four court colours have an L\* of 67 to 77 and the page colours 83 to 90. A court sticker is a small, outlined, tilted pill with the court number in it, and it always sits on a white card. So a court colour may share its hue with a page: the blue and the green court are deeper steps of the blue and the mint page.
- **Gold, silver and bronze mean rank.** They fill the rows and badges of places 1 to 3, the winner star and the crown, and nothing else. A whole row uses the brighter `--row-gold`; the star, the crown and the badge use `--medal-gold`. The unsaved mark uses the amber of `--warning-9`, which has the same value as `--medal-gold`, so it is a diamond and not a disc or a star.
- **Functional step 9 is never the fill of a control.**
- No gradients, no blur, no transparency, no pure black or white.

Where the colours sit on the wheel (hue in degrees):

| Colour                             | Hue    |
| ---------------------------------- | ------ |
| Error                              | 25     |
| Bronze                             | 50     |
| Gold, warning                      | 85     |
| Yellow page                        | 100    |
| Success                            | 145    |
| Mint page, court 3 green, neutrals | 166.19 |
| Blue page, court 1 blue, info      | 240    |
| Court 4, violet                    | 295    |
| Pink page                          | 346.19 |
| Court 2, pink                      | 350    |

The court colours stay out of the range from red to yellow (0 to 100), which belongs to errors, bronze, gold and the unsaved mark. Court pink sits next to the pink page and court blue and green share the hue of a page; the rule above says why that is fine.

Success green is close to the mint page. For that reason the "Afgerond" tag is neutral and not green, and success green is only used on a card, for a success message with an icon.

## Color tokens

Every colour value is a step of a `palette.mjs` ramp with `--chroma vivid --scheme light`, at the seed in the comment. Two values are derived instead, because the plain ramp step is dull there. Both keep the hue of their ramp and are written as OKLCH (lightness, chroma, hue):

- `--yellow-5`, the yellow page: `oklch(0.915 0.13 100)`. The ramp's own step 5 at seed 100 is beige (`#eae0a3`, chroma 0.079). The lightness is the highest that keeps the four page colours within 8 points of L\*; the yellow that was approved on the mock, `#f9e77b`, is 0.4 ΔE2000 away.
- `--medal-gold-bright`, the gold row: `oklch(0.83 0.17 85)`, the hue of `--medal-gold`, lighter. Over a whole row the ramp's step 9 looks like mustard.

```css
:root {
  /* Neutral base and ink. palette.mjs --seed 166.19 --chroma vivid --scheme light */
  --neutral-1: #fcfdfc;
  --neutral-2: #f8f9f8;
  --neutral-3: #eef1f0;
  --neutral-4: #e4e9e7;
  --neutral-5: #d9e0dd;
  --neutral-6: #ccd4d1;
  --neutral-7: #bcc6c2;
  --neutral-8: #a3aea9;
  --neutral-9: #adbbb5;
  --neutral-10: #9ba8a2;
  --neutral-11: #5e6562;
  --neutral-12: #2b2f2d;
  --ink: #05100b;

  /* Page hues. Steps of palette.mjs --chroma vivid --scheme light, per seed:
     step 4 = pale, step 5 or 6 = the page, step 12 = quiet text on the page */
  --mint-4: #c4f5df; /* seed 166.19 */
  --mint-5: #abefd2;
  --mint-12: #003727;
  --blue-4: #d2ecff; /* seed 240 */
  --blue-5: #bee4ff;
  --blue-12: #0d3147;
  --pink-4: #ffddee; /* seed 346.19 */
  --pink-6: #ffbbdf;
  --pink-12: #4c1637;
  --yellow-4: #f0eabd; /* seed 100 */
  --yellow-5: #f7e57a; /* derived: oklch(0.915 0.13 100), the ramp's hue with raised chroma */
  --yellow-12: #352e00;

  /* Court stickers: four strong ramp steps of about equal lightness */
  --court-1: #4eb5f6; /* blue, seed 240 step 8 */
  --court-2: #ff70bb; /* pink, seed 350 step 8 */
  --court-3: #00d7a0; /* green, seed 166.19 step 9 */
  --court-4: #b296ff; /* violet, seed 295 step 8 */

  /* Functional colours. Seeds 25, 145, 85 and 240 */
  --error-3: #ffebe9;
  --error-9: #ff002b;
  --error-11: #a93433;
  --error-12: #521615;
  --success-3: #dafbd9;
  --success-9: #00dd3e;
  --success-11: #03791f;
  --warning-3: #fcefd4;
  --warning-9: #e6ad00;
  --warning-11: #7e5e00;
  --info-3: #e3f3ff;
  --info-9: #0eafff;
  --info-11: #226a95;

  /* Medals. Gold: seed 85 vivid step 9. Silver: neutral 7. Bronze: seed 50 balanced step 9.
     Bright gold for a whole table row, derived: oklch(0.83 0.17 85), the gold hue, lighter */
  --medal-gold: #e6ad00;
  --medal-gold-bright: #f9bd01;
  --medal-silver: #bcc6c2;
  --medal-bronze: #e68a53;

  /* Surfaces and text */
  --surface: var(--neutral-1);
  --surface-disabled: var(--neutral-4);
  --border-disabled: var(--neutral-8);
  --outline: var(--ink);
  --rule: var(--ink);
  --text: var(--ink);
  --text-secondary: var(--neutral-11);
  --text-disabled: var(--neutral-11);
  --text-error: var(--error-11);

  /* Strong: solid black for what counts and for what is selected, the only fill with light text */
  --strong: var(--ink);
  --on-strong: var(--neutral-1);

  /* Page. The default is the neutral page; Layout sets data-page once per route */
  --page: var(--neutral-4);
  --page-subtle: var(--neutral-3);
  --page-text: var(--ink);
  --page-text-quiet: var(--neutral-11);
  --page-text-error: var(--error-12);

  /* Court sticker and medal rows */
  --court-text: var(--ink);
  --row-gold: var(--medal-gold-bright);
  --row-silver: var(--medal-silver);
  --row-bronze: var(--medal-bronze);
  --row-text: var(--ink);

  /* Status tags: pale fill in a card, card colour on a page, dark text, own icon */
  --status-planned-bg: var(--warning-3);
  --status-planned-text: var(--warning-11);
  --status-active-bg: var(--info-3);
  --status-active-text: var(--info-11);
  --status-done-bg: var(--neutral-4);
  --status-done-text: var(--neutral-11);
  --status-on-page-bg: var(--surface);

  /* Type: Inter for everything */
  --font: 'Inter', system-ui, sans-serif;
  --font-features: 'cv11', 'ss03';
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 2rem;
  --text-4xl: 2.5rem;
  --leading-tight: 1.1;
  --leading-snug: 1.3;
  --leading-normal: 1.5;
  --weight-body: 500;
  --weight-medium: 600;
  --weight-strong: 700;
  --weight-heavy: 800;
  --weight-black: 900;
  --tracking-tight: -0.025em;
  --tracking-caps: 0.06em;

  /* Shape */
  --outline-width: 3px;
  --outline-thin: 2px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 999px;

  /* Depth: one hard shadow, only on things you can press.
     The main button is black, so its shadow starts with a gap in the card colour. */
  --shadow-offset: 4px;
  --shadow-gap: 2px;
  --shadow: var(--shadow-offset) var(--shadow-offset) 0 var(--ink);
  --shadow-hover: 5px 5px 0 var(--ink);
  --shadow-pressed: 0 0 0 var(--ink);
  --shadow-strong: var(--shadow-gap) var(--shadow-gap) 0 var(--surface),
    6px 6px 0 var(--ink);
  --shadow-strong-hover: var(--shadow-gap) var(--shadow-gap) 0 var(--surface),
    7px 7px 0 var(--ink);

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;

  /* Sizes */
  --target: 44px;
  --control-height: 48px;
  --content-width: 48rem;
  --table-cell-y: 0.625rem;
  --table-cell-x: 0.5rem;
  --table-edge: 0.75rem;
  --table-rank-width: 3rem;
  --table-points-width: 4.25rem;

  /* Motion: only on hover and press */
  --duration-press: 80ms;
  --duration: 120ms;
  --ease: cubic-bezier(0.2, 0, 0, 1);

  /* Focus: a second ring at a distance, the shadow goes away */
  --focus-width: 3px;
  --focus-gap: 3px;
  --focus-ring: var(--ink);
  --focus-gap-color: var(--surface);
}
[data-page='ranking'] {
  --page: var(--mint-5);
  --page-subtle: var(--mint-4);
  --page-text-quiet: var(--mint-12);
}
[data-page='tournaments'] {
  --page: var(--blue-5);
  --page-subtle: var(--blue-4);
  --page-text-quiet: var(--blue-12);
}
[data-page='ladder'] {
  --page: var(--pink-6);
  --page-subtle: var(--pink-4);
  --page-text-quiet: var(--pink-12);
}
[data-page='players'] {
  --page: var(--yellow-5);
  --page-subtle: var(--yellow-4);
  --page-text-quiet: var(--yellow-12);
}
```

## Contrast

`palette.mjs --chroma vivid --scheme light` exits 0 for every seed used: 166.19, 240, 346.19, 100, 350, 295, 25, 145 and 85, and for seed 50 with `--chroma balanced`. Its own report for the neutral base and mint (seed 166.19):

```
PASS  neutral-11 on neutral-2: 5.65:1 (target 4.5:1)
PASS  neutral-12 on neutral-2: 12.88:1 (target 7:1)
PASS  neutral-12 on neutral-3: 11.98:1 (target 4.5:1)
PASS  accent-11 on neutral-2: 5.38:1 (target 4.5:1)
PASS  accent-11 on accent-2: 5.41:1 (target 4.5:1)
PASS  accent-on-solid on accent-9: 10.35:1 (target 4.5:1)
```

The script checks its own pairs, not the pairs of this design. The table below has every pair the design uses, computed with the same WCAG formula from the token block. Text needs 4.5:1; outlines and focus need 3:1. A row with `--page` or `--page-subtle` is computed for the page named in its first column.

| Pair                                                                            | Foreground              | Background            | Ratio   | Target | Result |
| ------------------------------------------------------------------------------- | ----------------------- | --------------------- | ------- | ------ | ------ |
| Text on the mint page                                                           | `--page-text`           | `--page`              | 14.75:1 | 4.5:1  | PASS   |
| Quiet text on the mint page                                                     | `--page-text-quiet`     | `--page`              | 10.16:1 | 4.5:1  | PASS   |
| Error text on the mint page                                                     | `--page-text-error`     | `--page`              | 10.78:1 | 4.5:1  | PASS   |
| Text on the blue page                                                           | `--page-text`           | `--page`              | 14.49:1 | 4.5:1  | PASS   |
| Quiet text on the blue page                                                     | `--page-text-quiet`     | `--page`              | 10.17:1 | 4.5:1  | PASS   |
| Error text on the blue page                                                     | `--page-text-error`     | `--page`              | 10.60:1 | 4.5:1  | PASS   |
| Text on the pink page                                                           | `--page-text`           | `--page`              | 12.37:1 | 4.5:1  | PASS   |
| Quiet text on the pink page                                                     | `--page-text-quiet`     | `--page`              | 9.09:1  | 4.5:1  | PASS   |
| Error text on the pink page                                                     | `--page-text-error`     | `--page`              | 9.04:1  | 4.5:1  | PASS   |
| Text on the yellow page                                                         | `--page-text`           | `--page`              | 15.15:1 | 4.5:1  | PASS   |
| Quiet text on the yellow page                                                   | `--page-text-quiet`     | `--page`              | 10.66:1 | 4.5:1  | PASS   |
| Error text on the yellow page                                                   | `--page-text-error`     | `--page`              | 11.08:1 | 4.5:1  | PASS   |
| Text on the neutral page                                                        | `--page-text`           | `--page`              | 15.76:1 | 4.5:1  | PASS   |
| Quiet text on the neutral page                                                  | `--page-text-quiet`     | `--page`              | 4.87:1  | 4.5:1  | PASS   |
| Error text on the neutral page                                                  | `--page-text-error`     | `--page`              | 11.53:1 | 4.5:1  | PASS   |
| Text on a card                                                                  | `--text`                | `--surface`           | 18.97:1 | 4.5:1  | PASS   |
| Quiet text on a card                                                            | `--text-secondary`      | `--surface`           | 5.86:1  | 4.5:1  | PASS   |
| Error text on a card                                                            | `--text-error`          | `--surface`           | 6.38:1  | 4.5:1  | PASS   |
| Error text on the pale error fill                                               | `--text-error`          | `--error-3`           | 5.68:1  | 4.5:1  | PASS   |
| Text in an invalid input                                                        | `--text`                | `--error-3`           | 16.87:1 | 4.5:1  | PASS   |
| Placeholder in an invalid input                                                 | `--text-secondary`      | `--error-3`           | 5.21:1  | 4.5:1  | PASS   |
| Light text on black (main button, winning score, "Nu", leader, selected option) | `--on-strong`           | `--strong`            | 18.97:1 | 4.5:1  | PASS   |
| Text on the pale fill, mint page (hovered input, option, chip)                  | `--text`                | `--page-subtle`       | 16.10:1 | 4.5:1  | PASS   |
| Placeholder on the pale fill, mint page                                         | `--text-secondary`      | `--page-subtle`       | 4.97:1  | 4.5:1  | PASS   |
| Text on the pale fill, blue page (hovered input, option, chip)                  | `--text`                | `--page-subtle`       | 15.83:1 | 4.5:1  | PASS   |
| Placeholder on the pale fill, blue page                                         | `--text-secondary`      | `--page-subtle`       | 4.89:1  | 4.5:1  | PASS   |
| Text on the pale fill, pink page (hovered input, option, chip)                  | `--text`                | `--page-subtle`       | 15.51:1 | 4.5:1  | PASS   |
| Placeholder on the pale fill, pink page                                         | `--text-secondary`      | `--page-subtle`       | 4.79:1  | 4.5:1  | PASS   |
| Text on the pale fill, yellow page (hovered input, option, chip)                | `--text`                | `--page-subtle`       | 15.85:1 | 4.5:1  | PASS   |
| Placeholder on the pale fill, yellow page                                       | `--text-secondary`      | `--page-subtle`       | 4.90:1  | 4.5:1  | PASS   |
| Text on the pale fill, neutral page (hovered input, option, chip)               | `--text`                | `--page-subtle`       | 17.02:1 | 4.5:1  | PASS   |
| Placeholder on the pale fill, neutral page                                      | `--text-secondary`      | `--page-subtle`       | 5.26:1  | 4.5:1  | PASS   |
| "Baan" on court sticker 1                                                       | `--court-text`          | `--court-1`           | 8.54:1  | 4.5:1  | PASS   |
| "Baan" on court sticker 2                                                       | `--court-text`          | `--court-2`           | 7.64:1  | 4.5:1  | PASS   |
| "Baan" on court sticker 3                                                       | `--court-text`          | `--court-3`           | 10.34:1 | 4.5:1  | PASS   |
| "Baan" on court sticker 4                                                       | `--court-text`          | `--court-4`           | 8.02:1  | 4.5:1  | PASS   |
| Text on the gold row                                                            | `--row-text`            | `--row-gold`          | 11.34:1 | 4.5:1  | PASS   |
| Text on the silver row                                                          | `--row-text`            | `--row-silver`        | 11.05:1 | 4.5:1  | PASS   |
| Text on the bronze row                                                          | `--row-text`            | `--row-bronze`        | 7.49:1  | 4.5:1  | PASS   |
| Number on the gold level badge                                                  | `--text`                | `--medal-gold`        | 9.53:1  | 4.5:1  | PASS   |
| Number on the silver level badge                                                | `--text`                | `--medal-silver`      | 11.05:1 | 4.5:1  | PASS   |
| Number on the bronze level badge                                                | `--text`                | `--medal-bronze`      | 7.49:1  | 4.5:1  | PASS   |
| Tag Gepland in a card                                                           | `--status-planned-text` | `--status-planned-bg` | 5.29:1  | 4.5:1  | PASS   |
| Tag Gepland on a page                                                           | `--status-planned-text` | `--status-on-page-bg` | 5.90:1  | 4.5:1  | PASS   |
| Tag Bezig in a card                                                             | `--status-active-text`  | `--status-active-bg`  | 5.20:1  | 4.5:1  | PASS   |
| Tag Bezig on a page                                                             | `--status-active-text`  | `--status-on-page-bg` | 5.78:1  | 4.5:1  | PASS   |
| Tag Afgerond in a card                                                          | `--status-done-text`    | `--status-done-bg`    | 4.87:1  | 4.5:1  | PASS   |
| Tag Afgerond on a page                                                          | `--status-done-text`    | `--status-on-page-bg` | 5.86:1  | 4.5:1  | PASS   |
| Success text on its pale fill                                                   | `--success-11`          | `--success-3`         | 5.00:1  | 4.5:1  | PASS   |
| Success text on a card                                                          | `--success-11`          | `--surface`           | 5.48:1  | 4.5:1  | PASS   |
| Warning text on its pale fill                                                   | `--warning-11`          | `--warning-3`         | 5.29:1  | 4.5:1  | PASS   |
| Warning text on a card                                                          | `--warning-11`          | `--surface`           | 5.90:1  | 4.5:1  | PASS   |
| Info text on its pale fill                                                      | `--info-11`             | `--info-3`            | 5.20:1  | 4.5:1  | PASS   |
| Info text on a card                                                             | `--info-11`             | `--surface`           | 5.78:1  | 4.5:1  | PASS   |
| Disabled text on the disabled fill (exempt, for information)                    | `--text-disabled`       | `--surface-disabled`  | 4.87:1  | none   | n/a    |
| Outline, shadow, focus ring and main button on the mint page                    | `--outline`             | `--page`              | 14.75:1 | 3:1    | PASS   |
| Outline, shadow, focus ring and main button on the blue page                    | `--outline`             | `--page`              | 14.49:1 | 3:1    | PASS   |
| Outline, shadow, focus ring and main button on the pink page                    | `--outline`             | `--page`              | 12.37:1 | 3:1    | PASS   |
| Outline, shadow, focus ring and main button on the yellow page                  | `--outline`             | `--page`              | 15.15:1 | 3:1    | PASS   |
| Outline, shadow, focus ring and main button on the neutral page                 | `--outline`             | `--page`              | 15.76:1 | 3:1    | PASS   |
| Outline, shadow and focus ring on a card                                        | `--outline`             | `--surface`           | 18.97:1 | 3:1    | PASS   |
| Outline against the pale fill, mint page                                        | `--outline`             | `--page-subtle`       | 16.10:1 | 3:1    | PASS   |
| Outline against the pale fill, blue page                                        | `--outline`             | `--page-subtle`       | 15.83:1 | 3:1    | PASS   |
| Outline against the pale fill, pink page                                        | `--outline`             | `--page-subtle`       | 15.51:1 | 3:1    | PASS   |
| Outline against the pale fill, yellow page                                      | `--outline`             | `--page-subtle`       | 15.85:1 | 3:1    | PASS   |
| Outline against the pale fill, neutral page                                     | `--outline`             | `--page-subtle`       | 17.02:1 | 3:1    | PASS   |
| Focus gap against the ink outline; gap in the shadow of the main button         | `--surface`             | `--outline`           | 18.97:1 | 3:1    | PASS   |
| Outline of an invalid input on the mint page                                    | `--error-11`            | `--page`              | 4.96:1  | 3:1    | PASS   |
| Outline of an invalid input on the blue page                                    | `--error-11`            | `--page`              | 4.88:1  | 3:1    | PASS   |
| Outline of an invalid input on the pink page                                    | `--error-11`            | `--page`              | 4.16:1  | 3:1    | PASS   |
| Outline of an invalid input on the yellow page                                  | `--error-11`            | `--page`              | 5.10:1  | 3:1    | PASS   |
| Outline of an invalid input on the neutral page                                 | `--error-11`            | `--page`              | 5.30:1  | 3:1    | PASS   |
| Outline of an invalid input on a card                                           | `--error-11`            | `--surface`           | 6.38:1  | 3:1    | PASS   |
| Outline of an invalid input against its pale fill                               | `--error-11`            | `--error-3`           | 5.68:1  | 3:1    | PASS   |
| Outline against court sticker 1                                                 | `--outline`             | `--court-1`           | 8.54:1  | 3:1    | PASS   |
| Outline against court sticker 2                                                 | `--outline`             | `--court-2`           | 7.64:1  | 3:1    | PASS   |
| Outline against court sticker 3                                                 | `--outline`             | `--court-3`           | 10.34:1 | 3:1    | PASS   |
| Outline against court sticker 4                                                 | `--outline`             | `--court-4`           | 8.02:1  | 3:1    | PASS   |
| Row line and medal outline against the gold row                                 | `--outline`             | `--row-gold`          | 11.34:1 | 3:1    | PASS   |
| Row line and medal outline against the silver row                               | `--outline`             | `--row-silver`        | 11.05:1 | 3:1    | PASS   |
| Row line and medal outline against the bronze row                               | `--outline`             | `--row-bronze`        | 7.49:1  | 3:1    | PASS   |
| Outline of star, crown and badge against gold                                   | `--outline`             | `--medal-gold`        | 9.53:1  | 3:1    | PASS   |
| Focus ring of an option on the list                                             | `--outline`             | `--surface`           | 18.97:1 | 3:1    | PASS   |
| Focus ring of a hovered option, mint page                                       | `--outline`             | `--page-subtle`       | 16.10:1 | 3:1    | PASS   |
| Focus ring of a hovered option, blue page                                       | `--outline`             | `--page-subtle`       | 15.83:1 | 3:1    | PASS   |
| Focus ring of a hovered option, pink page                                       | `--outline`             | `--page-subtle`       | 15.51:1 | 3:1    | PASS   |
| Focus ring of a hovered option, yellow page                                     | `--outline`             | `--page-subtle`       | 15.85:1 | 3:1    | PASS   |
| Focus ring of a hovered option, neutral page                                    | `--outline`             | `--page-subtle`       | 17.02:1 | 3:1    | PASS   |
| Focus ring of a selected option on black                                        | `--on-strong`           | `--strong`            | 18.97:1 | 3:1    | PASS   |
| Unsaved mark outline against its amber fill                                     | `--outline`             | `--warning-9`         | 9.53:1  | 3:1    | PASS   |
| Disabled outline on the mint page (exempt, for information)                     | `--border-disabled`     | `--page`              | 1.74:1  | none   | n/a    |
| Disabled outline on the blue page (exempt, for information)                     | `--border-disabled`     | `--page`              | 1.71:1  | none   | n/a    |
| Disabled outline on the pink page (exempt, for information)                     | `--border-disabled`     | `--page`              | 1.46:1  | none   | n/a    |
| Disabled outline on the yellow page (exempt, for information)                   | `--border-disabled`     | `--page`              | 1.79:1  | none   | n/a    |
| Disabled outline on the neutral page (exempt, for information)                  | `--border-disabled`     | `--page`              | 1.86:1  | none   | n/a    |

Lowest text pair: 4.79:1 (placeholder on the pale fill, pink page). Lowest outline pair: 4.16:1 (outline of an invalid input on the pink page). Every size of text passes at the body target, so large text passes too.

The edge of the main button is its black fill, so it has the contrast of the ink outline. The 2px gap in its shadow is the card colour against ink, 18.97:1.

### Page colours are equally light

| Page    | Token         | Value     | CIE L\* |
| ------- | ------------- | --------- | ------- |
| Mint    | `--mint-5`    | `#abefd2` | 89.4    |
| Blue    | `--blue-5`    | `#bee4ff` | 88.8    |
| Pink    | `--pink-6`    | `#ffbbdf` | 83.0    |
| Yellow  | `--yellow-5`  | `#f7e57a` | 90.4    |
| Neutral | `--neutral-4` | `#e4e9e7` | 91.9    |

The four tab colours lie within 7.4 points of L\* (target: 8), so no tab looks heavier than another. Pink sits one ramp step deeper than mint and blue, because at the same step it looks weaker than the other three. Yellow is as light as that leaves room for.

### Court colours

Distance between each pair of court colours in ΔE2000, in normal vision and with deuteranopia and protanopia simulated at full strength (Machado, Oliveira and Fernandes, 2009). The targets are 20 in normal vision and 10 under simulation.

| Pair of courts       | Normal vision | Deuteranopia | Protanopia |
| -------------------- | ------------- | ------------ | ---------- |
| 1 blue and 2 pink    | 51.6          | 17.3         | 11.5       |
| 1 blue and 3 green   | 37.5          | 33.6         | 39.0       |
| 1 blue and 4 violet  | 25.5          | 1.1          | 5.6        |
| 2 pink and 3 green   | 80.2          | 15.6         | 36.5       |
| 2 pink and 4 violet  | 22.4          | 18.2         | 11.1       |
| 3 green and 4 violet | 46.5          | 34.5         | 42.8       |

Every pair meets the target in normal vision. Under simulation five pairs meet theirs and one does not: **court 1 (blue) and court 4 (violet)**, which look alike to someone with red-green colour blindness. The second cue for that pair is the court number: the sticker reads "Baan 1" or "Baan 4" in weight 900, and a card's accessible name starts with the court. Blue and violet are courts 1 and 4, so the pair only meets in a tournament with four or more courts.

- The four are about equally light (L\* 70.4, 66.9, 76.8 and 68.4), so none is louder than another. In greyscale they are nearly the same grey, and the court number tells them apart.
- Distance from the medal colours: at least 22.0 (pink to silver); at least 40.6 to either gold and 35.5 to bronze.
- With a fully passing set the four cannot be equally light: under simulation only lightness and the blue-to-yellow axis are left, and the yellow end belongs to gold. Equal weight and the approved blue and green were chosen over that.
- Courts 1 and 2, which most tournaments use, are 51.6 apart in normal vision and at least 11.5 under simulation.

## Type

Inter for everything, from the variable file in the repository (weights 100 to 900). Fallback: `system-ui, sans-serif`. There is no second font.

Character comes from three things:

- **Weight.** Headings and numbers are 800 or 900; body text is 500. The jump in weight replaces a display font.
- **The single-storey "a"** (`font-feature-settings: 'cv11'`) and round punctuation (`'ss03'`). Both are in the font file and make Inter rounder. Set them on `body`, and again on buttons and inputs.
- **Tabular numerals** (`font-variant-numeric: tabular-nums`) on every score, rank, count and date in a table, and on the court number.

| Token         | Size | Use                                                                                                   | Weight     | Line height |
| ------------- | ---- | ----------------------------------------------------------------------------------------------------- | ---------- | ----------- |
| `--text-xs`   | 12px | Table headers (all capitals, tracking 0.06em)                                                         | 800        | 1.3         |
| `--text-sm`   | 14px | Meta lines, counts, tags, save state, header button, tabs below 768px, names on ladder levels 2 to 10 | 500 to 800 | 1.3         |
| `--text-base` | 16px | Names, body text, buttons, inputs, desktop tabs, "Baan 1", "Nu", the name on ladder level 1           | 500 to 900 | 1.5         |
| `--text-lg`   | 18px | App name, round heading, points in the phone table                                                    | 800 or 900 | 1.1         |
| `--text-xl`   | 20px | Points in the desktop table, initials in a ladder circle                                              | 900        | 1.1         |
| `--text-2xl`  | 24px | `h2`, score inputs                                                                                    | 900        | 1.1         |
| `--text-3xl`  | 32px | `h1` on a phone, initials in the circle of ladder level 1                                             | 900        | 1.1         |
| `--text-4xl`  | 40px | `h1` from 768px                                                                                       | 900        | 1.1         |

- Sizes from `--text-lg` up get `letter-spacing: -0.025em`. So do "Baan 1" and "Nu".
- Capitals are only used at `--text-xs`, for table headers.
- Names in a match card are weight 500, and 800 for both players of the winning pair. Names in the ranked table are 600. Points are always the heaviest text in their row.
- Tabs: weight 600, the current tab 800.
- Text is left-aligned. Only numbers in a table and the right side of a desktop match card align right. The ladder is the exception: a name is centred under its circle.
- Names never get automatic hyphenation (`hyphens: manual`). A name breaks at a space or at its own hyphen, and inside a word only when the word alone is wider than its column.

## Shape

- **Outline:** 3px ink (`--outline-width`) on cards, buttons, inputs, the ranked table, the rules sheet and ladder circles. 2px (`--outline-thin`) on small parts: avatars, court stickers, "Nu", the level badge, a chip.
- **Radius:** 8px for inputs and tags, 12px for buttons, 16px for cards and sheets, full for avatars, pills and badges. The mix is on purpose: the smaller the part, the smaller the radius.
- **Lines:** always ink. 2px between the rows of a table and after a round heading; 3px under the header row of a table and after the heading of the current round.
- **Tilt:** a court sticker is rotated 4 degrees to the left. Nothing else is tilted.
- **Marker:** an `h2` starts with a solid dot in the colour of the heading (`--page-text`), 0.625em wide, without an outline. It is a bullet, and the only decoration. It is not white, because a white dot with an outline looks like a radio button.
- **Icons:** simple line icons, as high as the text they sit in (1em), drawn in the text colour. The star and the crown are filled with gold and outlined in ink. The medal in a ranked table has a white disc with an ink outline and an ink ribbon with two tails.

## Depth

One shadow, described under "Signature move". The shadow is ink, never a tint or a blur. There are no other levels of depth: the page, a card and an input differ in colour and outline only.

| Token                   | Value                                        | Use                         |
| ----------------------- | -------------------------------------------- | --------------------------- |
| `--shadow`              | 4px 4px ink                                  | Default button, linked card |
| `--shadow-hover`        | 5px 5px ink                                  | The same, on hover          |
| `--shadow-strong`       | 2px 2px card colour, then ink out to 6px 6px | Main button                 |
| `--shadow-strong-hover` | 2px 2px card colour, then ink out to 7px 7px | Main button on hover        |
| `--shadow-pressed`      | none                                         | Every pressed button        |

A parent must leave 4px free at the right and bottom of a default button and 6px at the right and bottom of a main button, so the shadow is not cut off. Where a line or an outline follows, keep at least 4px between the shadow and that line. The desktop header does this: its row is 60px high, so the shadow of the 44px button ends 6px above the header line.

## Spacing

Steps of 4px: `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-5` 24, `-6` 32, `-7` 48, `-8` 64.

- Inside a group: 8 or 12px. Between cards: 12px. Between a round and the next: 24px. Above an `h2`: 32px.
- Page padding 16px at the sides; content at most 768px wide.
- Card padding 12px on a phone, 16px from 768px. The rules sheet: 16px on a phone, 24px from 768px.
- Controls are 48px high; the header button, links and the app name are 44px; tabs are 48px below 768px and 60px from 768px.
- Ladder: 8px between players, 16px between the rows of one level, 32px between levels. A level of three fits one row at 360px. At 320px it does not: three columns of 96px with two gaps of 8px need 304px and the page has 288px, so the third player wraps. The 32px between levels against 16px inside a level keeps that player with its level.

**Ranked table.** The table is one white sticker: a box with a 3px outline and a 16px radius that clips its rows. These are its widths:

| Part                         | Phone (below 768px)         | From 768px                                |
| ---------------------------- | --------------------------- | ----------------------------------------- |
| Outline of the box           | 3px                         | 3px                                       |
| Cell padding, top and bottom | 10px                        | 10px                                      |
| Rank column                  | 48px: 12px at left, 0 right | 48px: 12px at left, 0 right               |
| Name column                  | the rest, 8px at each side  | the rest, 8px at each side                |
| Number columns               | not shown                   | fit their content, 8px at left, 4px right |
| Points column                | 68px: 0 at left, 12px right | fits its content, 8px at left, 12px right |
| Table layout                 | fixed                       | automatic                                 |

Measured in the sample:

| Width  | Page       | Box   | Room for the name         | "Annemarijke van Schaijk-de Vries" (32 characters) |
| ------ | ---------- | ----- | ------------------------- | -------------------------------------------------- |
| 320px  | both       | 288px | 150px                     | two lines, in full                                 |
| 360px  | both       | 328px | 190px                     | two lines, in full                                 |
| 768px+ | Ranking    | 736px | 139px, next to the avatar | two lines, in full (it needs 131px)                |
| 768px+ | Tournament | 736px | 238px, next to the avatar | two lines, in full                                 |

A name keeps at most two lines at every width and is cut with an ellipsis after that. On a phone the second line under the name is a dot row (see "Components").

Other measurements of the sample, at 320 and 360px: no sideways scrolling on any of the five sample pages; the header is 107px high (63px from 768px); a match card leaves 189px for a name at 360px and 149px at 320px; the ladder's longest name takes three lines; every button, input and separate link is at least 44px high. A link inside running text is as high as its line. Where `JOURNEY.md` gives other name widths for the ranked table, the values above hold.

## Motion

- Only hover and press move, and only on things you can press.
- Hover: 1px up and left, shadow 1px longer. Press: 4px down and right, shadow 0. Both in `--duration-press` (80ms) with `--ease`.
- Colour changes (input hover) use `--duration` (120ms) with `--ease`.
- A loading button shows a turning spinner.
- No bounce, no fade-in of content, no movement while a page loads.
- `prefers-reduced-motion: reduce`: no movement, no transition and a spinner that stands still. The shadow and the input fill still change at once, so the states stay visible.

## Focus

One rule for every focusable element:

```css
:focus-visible {
  outline: var(--focus-width) solid var(--focus-ring);
  outline-offset: var(--focus-gap);
  box-shadow: 0 0 0 var(--focus-gap) var(--focus-gap-color);
}
```

- A second ink ring appears 3px outside the element, and the gap is painted in the card colour. A button loses its offset shadow while it has focus.
- Focus differs from rest by shape (a double outline, no shadow), not by colour.
- The ring is ink on every page colour, at 12.37:1 or more. The gap against the ink outline is 18.97:1.
- The main button and the winning score are black, so there the gap is a white ring between two black shapes.
- Tabs and the options of a dropdown or multiselect draw the ring inside the element (negative offset), so it is not cut off by the edge of the header or the list. On a selected option, which is black, the inside ring is `--on-strong`.
- A match card that receives focus after saving shows the same ring.

## Components and their states

**Main button** (the primary action of a page or card: "Opslaan", "Toevoegen", "Toernooi starten")

| State    | Look                                                                                                   |
| -------- | ------------------------------------------------------------------------------------------------------ |
| Default  | `--strong` fill, `--on-strong` text (weight 800), 3px ink outline, 12px radius, `--shadow-strong`      |
| Hover    | 1px up and left, `--shadow-strong-hover`. Same fill                                                    |
| Focus    | Double ring, no shadow                                                                                 |
| Pressed  | 4px down and right, no shadow                                                                          |
| Disabled | `--surface-disabled` fill, `--text-disabled` text, `--border-disabled` outline, no shadow, no movement |
| Loading  | As pressed, with a spinner in `--on-strong` before the label; cannot be pressed                        |

A disabled main button is grey, not black, so it cannot be taken for a winning score.

**Default button** (secondary action, the header button): the same six states with a `--surface` fill, ink text, `--shadow` and `--shadow-hover`, and an ink spinner.

**Input** (text, number, score, dropdown, multiselect, calendar field)

| State    | Look                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------- |
| Default  | `--surface` fill, 3px ink outline, 8px radius, no shadow. Placeholder in `--text-secondary`              |
| Hover    | `--page-subtle` fill                                                                                     |
| Focus    | Double ring. Pressing an input equals focus                                                              |
| Disabled | `--surface-disabled` fill, `--text-disabled` text, `--border-disabled` outline                           |
| Error    | `--error-11` outline, `--error-3` fill, also on hover, and below it an error message. Never colour alone |

On the pink page the hover fill and the error fill are both pale pink (9.2 ΔE apart). They differ in the outline, ink against red, and in the message below the field.

**Score input:** 64 by 48px, `--text-2xl`, weight 900, centred. The winning stored score has the `--strong` fill and `--on-strong` numerals, also on hover. While someone types, the box is white.

**Options and chips** (dropdown, multiselect, calendar): an option is 44px high on `--surface`.

| State             | Look                                                                                                           |
| ----------------- | -------------------------------------------------------------------------------------------------------------- |
| Default           | `--surface` fill, ink text                                                                                     |
| Hover             | `--page-subtle` fill                                                                                           |
| Keyboard focus    | A 3px ink ring inside the option, 3px from its edge. The fill does not change                                  |
| Selected          | `--strong` fill, `--on-strong` text in weight 700, a check icon. The same for a checked box and a selected day |
| Selected, focused | As selected, with the inside ring in `--on-strong`                                                             |

The pale fill alone is never the sign of focus: it is about 1.2:1 against the list. A chip in a multiselect is a pill with the `--page-subtle` fill and a 2px outline.

**Link:** ink, weight 700, 2px underline that grows to 3px on hover, 44px high. It looks the same on a page colour and on a card.

**Error message:** a warning icon and text in weight 700. Inside a card the text is `--text-error`; straight on a page it is `--page-text-error`. The icon has the colour of the text.

**Success message** (a separate message, not the quiet "Opgeslagen" label of a match card): only inside a card: a check icon and text in `--success-11`, weight 700, on the `--success-3` fill with an 8px radius. Straight on a page colour there is no success green; on the mint page it would be 4.26:1 and close to the page.

**Header:** `--surface` with a 3px ink line below, on every page. App name `--text-lg`, weight 900. Tabs are `--text-sm` below 768px and `--text-base` from 768px. The current tab is weight 800 with a 5px bar in `--strong` that joins the header line. Below 768px: two rows, 107px high, scrolls away. From 768px: one row, 63px high, fixed; the button sits 6px from the top so its shadow stays 6px clear of the header line.

**Page header:** the `h1` in `--page-text`; the intro and the meta line in `--page-text-quiet`; links in ink.

**Round heading:** `--text-lg`, weight 800, followed by a 2px ink line to the right edge. The current round has "Nu" after its name and a 3px line.

**"Nu" mark:** a black sticker of the same size as a court sticker: `--strong` fill, `--on-strong` text, `--text-base`, weight 900, a pill with a 2px outline. It is not tilted and has no shadow. It is the only black part in a round heading, so the current round is the loudest heading on the page.

**Court sticker:** "Baan 1" in ink on the court colour: `--text-base`, weight 900, a pill with a 2px ink outline, tilted 4 degrees. No shadow: it cannot be pressed. The colour follows the court number: court 1 blue, 2 pink, 3 green, 4 violet, and court 5 is blue again. In one card the sticker can meet the amber unsaved mark and the gold winner star; they differ in colour and in shape: a pill with text, a diamond and a star.

**Match card:** `--surface`, 3px outline, 16px radius, no shadow. Top row: the court sticker and the save state at the right.

| Save state       | Look                                                                |
| ---------------- | ------------------------------------------------------------------- |
| Nog geen uitslag | Dashed circle icon, quiet text                                      |
| Opgeslagen       | Check icon, quiet text; the winning pair is marked (see below)      |
| Niet opgeslagen  | Amber diamond, ink outline, ink text in weight 700, the main button |
| Save failed      | As "Niet opgeslagen", with the error message below the button       |

**Winner mark:** shown only from the stored score. Both names of the winning pair are weight 800 and each name ends with a gold star (18px, ink outline, text alternative "Winnaar"). The star stays on the line of the last word of the name. A side never shows one star for two players. The winning score is black. A ladder match has one player per side, so one star.

**Dot row:** short facts on one line with a middle dot between them: the meta line under an `h1`, the second line in the phone standings, the line in a tournament card. An item never breaks inside, and a line never starts or ends with a dot: when the row wraps, the dot at the break is not shown.

**Status tag:** a label, not a control. No outline, no shadow, 8px radius, `--text-sm`, weight 700, an icon with its own shape.

| Tag      | Icon          | Text           | Fill in a card | Fill on a page |
| -------- | ------------- | -------------- | -------------- | -------------- |
| Gepland  | Clock         | `--warning-11` | `--warning-3`  | `--surface`    |
| Bezig    | Play triangle | `--info-11`    | `--info-3`     | `--surface`    |
| Afgerond | Check         | `--neutral-11` | `--neutral-4`  | `--surface`    |

On a page colour the pale fills would fade into the page, most of all the pale blue of "Bezig" on the blue page, so there the tag is white. The three differ in icon and word, so they can be told apart without colour. None has an outline or a shadow, so a tag does not look like a button, a court sticker or the "Nu" mark.

**Avatar:** a circle with initials on `--surface` and a 2px outline. 25px in a match card on a phone, 28px from 768px.

**Ladder:** each player is a white circle with a 3px outline, 75px wide, with the name below it. Level 1 is 100px, has the `--strong` fill with `--on-strong` initials, and the gold crown above it. The number badge is `--medal-gold`, `--medal-silver` or `--medal-bronze` on levels 1 to 3 and white below that. Names are `--text-sm` and weight 700, and `--text-base` on level 1, so a word of 11 letters fits the 96px column. Levels are 32px apart.

**Ranked table:** a white box, see "Spacing". Header row in small capitals. Rank number weight 800. The rows of ranks 1 to 3 have the `--row-gold`, `--row-silver` and `--row-bronze` fill, with all text in `--row-text`, also the counts. In those rows a medal (18 by 22px, with a text alternative) sits next to the rank number. Its disc is white and its ribbon ink: the row carries the colour, and a coloured disc would vanish in it. Points weight 900. A row gets its medal colour and its medal together, under the rule in `JOURNEY.md` for who gets a medal.

**Linked card** (tournament list): as a match card, plus the shadow and the hover and press movement, because it can be pressed. A card without a link has no shadow.

**Rules text** (`/rules`, `/ladder/rules`): the text sits on a white sheet, `--surface` with a 3px outline and a 16px radius, without a shadow. The `h1` stays on the page colour above the sheet. Long text is not set straight on a bright colour.

**Empty state:** text straight on the page, in `--page-text`, with an ink link.

## Never (this project's tells at risk)

- No card inside a card. A match card holds inputs, a sticker and a button, never another outlined box with content.
- No shadow on something that cannot be pressed, and no second shadow style.
- No gradient, blur, glow, transparency or coloured side border.
- No coloured card and no second page colour on one page. No page colour in the header.
- No light text on anything but black. No `--strong` fill on a part that is not in the "Strong" row under "Colour roles".
- No grey text on a page colour.
- No fill that changes on hover, except the pale tint of an input or an option.
- No fifth court colour, and no court colour from red to yellow.
- No font besides Inter. A finding that Inter is overused is accepted in advance by the user.
- No centred headings or centred body text.
- No illustrations, mascot or new image files. Icons only.

## Decisions and open questions

None. The user confirmed this file on the sample on 2026-12-23.

Decided by the user on the mock (2026-12-23):

- One colour per tab: mint for the ranking, sky blue for tournaments, pink for the ladder, yellow for the players. White header and stickers.
- Black for the winning score, the main button, "Nu" and the ladder leader.
- The main button is black with light text, then a thin white gap, then the hard black shadow.
- Tilted court stickers in four colours. Inter.

Decided in this file:

| Question                                             | Choice                                                                                                           |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| States of the main button                            | The table under "Main button"                                                                                    |
| Quiet text straight on a page colour                 | The darkest step of the page's hue (`--page-text-quiet`); grey on the neutral page                               |
| Links straight on a page colour                      | Ink with an underline, as on a card                                                                              |
| Errors straight on a page colour                     | `--page-text-error`, a darker red than on a card, with the warning icon                                          |
| Status tag straight on a page colour                 | White fill, the same text colour and icon                                                                        |
| Rules text                                           | On a white sheet                                                                                                 |
| The dot before an `h2`                               | Solid ink                                                                                                        |
| Fill of an avatar                                    | White (`--surface`)                                                                                              |
| Fill of a hovered input, a hovered option and a chip | The pale step of the page hue (`--page-subtle`)                                                                  |
| A selected option, a checked box, a selected day     | Black (`--strong`) with light text and a check icon                                                              |
| 404 page                                             | The neutral page, `--neutral-4`                                                                                  |
| Medals in the medal rows                             | White disc, ink ribbon, ink outline                                                                              |
| The current round                                    | A larger black "Nu" and a 3px line; court stickers keep their colour in every round                              |
| Long names on the ladder                             | 14px below level 1 and no automatic hyphenation                                                                  |
| Gold of the medal rows                               | The brighter gold of the approved mock, in its own token; small marks keep `--medal-gold`                        |
| Court colours                                        | The blue and green of the approved mock, pink and violet. Orange is not a court colour: it is 4.9 ΔE from bronze |
| Keyboard focus in a list of options                  | An ink ring inside the option; the pale fill is hover only                                                       |

Left to the build, inside these tokens: the sizes of the overlays of dropdown and calendar, forced-colours mode, and the update of the name widths in `JOURNEY.md`.
