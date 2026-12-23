# Design: Mint Sticker

**Date:** 2026-12-23 · **Status:** locked (confirmed on the user's behalf; the user delegated the choice on 2026-12-23)
**Archetype:** Jester, with the Everyman's familiarity · **Register:** calm structure for tables and forms · expressive at: the score in a match card, the medals, the press of a button
**Grounding:** the artificial grass of a foosball field + a sheet of round price stickers
**DNA:** Playful Geometric + composition from the Ledger Grid · **Dominant axis:** composition (fat ink outlines on ruled lines)
**Composition:** dealt (Playful Geometric × Ledger Grid, variance 2 of 10, seed `blaco|2026-12-23|0`, hand 4 of 5, ledger in `.design-foundations/used-dna.json`)
**Pins:** family=playful-geometric, discipline=ledger-grid, signature=hard-offset-shadow, chroma=vivid (user, 2026-12-23). Font: Inter for all text (user). Light theme only (user). Two sport accents on a neutral base (user). Hue: dealt, 166.19.

This file is the law for colour, type, shape, depth, spacing, motion and focus. A later phase that cannot meet a requirement with these values goes back to the plan; it does not change a value here. Page structure is in `JOURNEY.md`.

The sample is `mocks/tournament-styled.html` (screenshots `mocks/tournament-styled-360.png` and `-desktop.png`). Two colour sets that were not chosen are in `mocks/tournament-styled-option-b.png` (Court Blue) and `-option-c.png` (Lime Ledger). Those two images show an earlier state of the sample. Their values and the reason for the choice are in `.design-foundations/build/2026-12-23-padel-ui-restyle-phase-2-discovery.md`.

## Direction

A scoreboard that looks like a sticker sheet: thick ink outlines, round shapes and a few flat, bright fills on light paper. It serves colleagues who enter scores on a phone at the court, so names, scores and ranks sit on calm ruled lines and are always ink on a light or bright surface. Mint is the padel colour and pink the foosball colour; the header and `/players` stay neutral.

## Signature move

Every element you can press (a button, a link that looks like a button, a linked card) has one hard shadow: 4px right and 4px down, in ink, without blur. On hover it lifts 1px. When pressed it moves onto its shadow. **Nothing else has a shadow.** A match card, an input, a tag and a table are flat. So a shadow always means "you can press this".

## Expressive moments

- **The score.** Score inputs hold the largest numerals on the page (24px, weight 900, tabular). The winning stored score gets the section fill.
- **Medals and crown.** A small medal next to ranks 1 to 3; the crown above the player on ladder level 1, with gold, silver and bronze number badges on levels 1 to 3. Gold, silver and bronze mean nothing else. The unsaved mark uses the amber of `--warning-9`, which has the same value as gold, so it is a diamond and not a disc.
- **The press.** The button lands on its shadow in 80ms.

Everything else stays calm: no decoration in forms, tables or running text.

## Colour roles

| Role           | Token                                 | Use                                                                        |
| -------------- | ------------------------------------- | -------------------------------------------------------------------------- |
| Page           | `--background`                        | The paper behind everything                                                |
| Card and input | `--surface`                           | Cards, inputs, default buttons, the header                                 |
| Ink            | `--ink`, `--text`, `--outline`        | All main text, all outlines, the shadow                                    |
| Quiet text     | `--text-secondary`                    | Meta lines, counts, captions, placeholders                                 |
| Section fill   | `--accent-solid`, `--accent-on-solid` | Primary button, winning score, the "Nu" mark, the dot before a heading     |
| Section pale   | `--accent-subtle`                     | Avatars, input hover. On a neutral page this is `--neutral-4`              |
| Section text   | `--accent-text`                       | Reserved. Not used in the sample; links are ink with an underline          |
| Table lines    | `--rule`                              | Lines between rows and after a round heading                               |
| Functional     | `--error-*` and the other three       | Step 3 as pale fill, step 11 as text, step 9 only for icons and lines      |
| Medals         | `--medal-gold`, `-silver`, `-bronze`  | Medal discs, the winner star, the crown, the number badge of levels 1 to 3 |

Rules:

- **Text on a fill is always ink.** Never white text, never quiet text on a fill.
- **A fill never gets darker on hover.** Text on the darker pink (step 10) is 4.32:1, which fails. Hover moves the element instead.
- **Padel is the default accent.** `Layout` sets `data-section="foosball"` or `data-section="neutral"` once per page; components only read `--accent-*`.
- **Neutral pages have no accent.** There the accent tokens fall back to the card colour and ink, so a primary button looks like a default button.
- **The header is neutral on every page**, including its button and the bar under the current tab.
- **Functional step 9 is never the fill of a control.** That keeps status colours apart from the accents.
- No gradients, no blur, no transparency, no pure black or white.

Distance on the colour wheel (the hue of each colour, in degrees):

| Colour        | Hue | From mint (166) | From pink (346) |
| ------------- | --- | --------------- | --------------- |
| Success       | 145 | 21              | 159             |
| Warning, gold | 85  | 81              | 99              |
| Info          | 240 | 74              | 106             |
| Error         | 25  | 141             | 39              |

Success green is close to mint. For that reason the "Afgerond" tag is neutral and not green, and success green is only used for a success message with an icon.

## Color tokens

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

  /* Padel accent. Same run, accent ramp */
  --padel-1: #f7fffb;
  --padel-2: #eefdf6;
  --padel-3: #d9faea;
  --padel-4: #c4f5df;
  --padel-5: #abefd2;
  --padel-6: #8fe8c3;
  --padel-7: #6addb2;
  --padel-8: #1fc895;
  --padel-9: #00d7a0;
  --padel-10: #00c18f;
  --padel-11: #007556;
  --padel-12: #003727;
  --padel-on-solid: #05100b;

  /* Foosball accent. palette.mjs --seed 346.19 --chroma vivid --scheme light */
  --foosball-1: #fffcfd;
  --foosball-2: #fff6fa;
  --foosball-3: #ffeaf4;
  --foosball-4: #ffddee;
  --foosball-5: #ffcde7;
  --foosball-6: #ffbbdf;
  --foosball-7: #ffa1d5;
  --foosball-8: #ff6ec5;
  --foosball-9: #f728b2;
  --foosball-10: #dd139e;
  --foosball-11: #9e3475;
  --foosball-12: #4c1637;
  --foosball-on-solid: #140a0f;

  /* Functional colours */
  --error-3: #ffebe9;
  --error-9: #ff002b;
  --error-11: #a93433;
  --success-3: #dafbd9;
  --success-9: #00dd3e;
  --success-11: #03791f;
  --warning-3: #fcefd4;
  --warning-9: #e6ad00;
  --warning-11: #7e5e00;
  --info-3: #e3f3ff;
  --info-9: #0eafff;
  --info-11: #226a95;

  /* Medals. Gold: seed 85 vivid step 9. Silver: neutral 7. Bronze: seed 50 balanced step 9 */
  --medal-gold: #e6ad00;
  --medal-silver: #bcc6c2;
  --medal-bronze: #e68a53;

  /* Semantic aliases */
  --background: var(--neutral-3);
  --surface: var(--neutral-1);
  --surface-hover: var(--neutral-2);
  --surface-disabled: var(--neutral-4);
  --rule: var(--neutral-7);
  --border-disabled: var(--neutral-8);
  --outline: var(--ink);
  --text: var(--ink);
  --text-secondary: var(--neutral-11);
  --text-disabled: var(--neutral-11);

  /* Section accent. Padel is the default; Layout switches it once per page. */
  --accent-subtle: var(--padel-3);
  --accent-solid: var(--padel-9);
  --accent-on-solid: var(--padel-on-solid);
  --accent-text: var(--padel-11);

  /* Status tags: pale fill, dark text, own icon */
  --status-planned-bg: var(--warning-3);
  --status-planned-text: var(--warning-11);
  --status-active-bg: var(--info-3);
  --status-active-text: var(--info-11);
  --status-done-bg: var(--neutral-4);
  --status-done-text: var(--neutral-11);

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

  /* Depth: one hard shadow, only on things you can press */
  --shadow-offset: 4px;
  --shadow: var(--shadow-offset) var(--shadow-offset) 0 var(--ink);
  --shadow-hover: 5px 5px 0 var(--ink);
  --shadow-pressed: 0 0 0 var(--ink);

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
  --table-cell-x-wide: 0.75rem;
  --table-rank-width: 2.5rem;
  --table-points-width: 3.75rem;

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
[data-section='foosball'] {
  --accent-subtle: var(--foosball-3);
  --accent-solid: var(--foosball-9);
  --accent-on-solid: var(--foosball-on-solid);
  --accent-text: var(--foosball-11);
}
[data-section='neutral'] {
  --accent-subtle: var(--neutral-4);
  --accent-solid: var(--surface);
  --accent-on-solid: var(--ink);
  --accent-text: var(--ink);
}
```

## Contrast

`palette.mjs --seed 166.19 --chroma vivid --scheme light` and `--seed 346.19` both exit 0. Their own report:

```
PASS  neutral-11 on neutral-2: 5.65:1 (target 4.5:1)
PASS  neutral-12 on neutral-2: 12.88:1 (target 7:1)
PASS  neutral-12 on neutral-3: 11.98:1 (target 4.5:1)
PASS  padel-11 on neutral-2: 5.38:1 (target 4.5:1)
PASS  padel-11 on padel-2: 5.41:1 (target 4.5:1)
PASS  padel-on-solid on padel-9: 10.35:1 (target 4.5:1)
PASS  foosball-11 on neutral-2: 6.2:1 (target 4.5:1)
PASS  foosball-11 on foosball-2: 6.18:1 (target 4.5:1)
PASS  foosball-on-solid on foosball-9: 5.46:1 (target 4.5:1)
```

The design uses more pairs than the script checks. These are computed with the same WCAG formula. Text needs 4.5:1; outlines and focus need 3:1.

| Pair                                                            | Foreground              | Background            | Ratio   | Target | Result |
| --------------------------------------------------------------- | ----------------------- | --------------------- | ------- | ------ | ------ |
| Text on page                                                    | `--text`                | `--background`        | 17.02:1 | 4.5:1  | PASS   |
| Text on card                                                    | `--text`                | `--surface`           | 18.97:1 | 4.5:1  | PASS   |
| Quiet text on page                                              | `--text-secondary`      | `--background`        | 5.26:1  | 4.5:1  | PASS   |
| Quiet text on card                                              | `--text-secondary`      | `--surface`           | 5.86:1  | 4.5:1  | PASS   |
| Quiet text on hover surface                                     | `--text-secondary`      | `--surface-hover`     | 5.66:1  | 4.5:1  | PASS   |
| Text on padel fill (button, winning score, Nu)                  | `--padel-on-solid`      | `--padel-9`           | 10.34:1 | 4.5:1  | PASS   |
| Text on foosball fill                                           | `--foosball-on-solid`   | `--foosball-9`        | 5.46:1  | 4.5:1  | PASS   |
| Text on padel pale (avatar, input hover)                        | `--text`                | `--padel-3`           | 17.33:1 | 4.5:1  | PASS   |
| Quiet text on padel pale (placeholder in a hovered input)       | `--text-secondary`      | `--padel-3`           | 5.35:1  | 4.5:1  | PASS   |
| Text on foosball pale                                           | `--text`                | `--foosball-3`        | 16.89:1 | 4.5:1  | PASS   |
| Quiet text on foosball pale                                     | `--text-secondary`      | `--foosball-3`        | 5.22:1  | 4.5:1  | PASS   |
| Text on neutral pale (avatar and input hover on a neutral page) | `--text`                | `--neutral-4`         | 15.76:1 | 4.5:1  | PASS   |
| Quiet text on neutral pale                                      | `--text-secondary`      | `--neutral-4`         | 4.87:1  | 4.5:1  | PASS   |
| Padel accent text on card                                       | `--padel-11`            | `--surface`           | 5.60:1  | 4.5:1  | PASS   |
| Padel accent text on page                                       | `--padel-11`            | `--background`        | 5.02:1  | 4.5:1  | PASS   |
| Foosball accent text on card                                    | `--foosball-11`         | `--surface`           | 6.43:1  | 4.5:1  | PASS   |
| Foosball accent text on page                                    | `--foosball-11`         | `--background`        | 5.77:1  | 4.5:1  | PASS   |
| Tag Gepland                                                     | `--status-planned-text` | `--status-planned-bg` | 5.29:1  | 4.5:1  | PASS   |
| Tag Bezig                                                       | `--status-active-text`  | `--status-active-bg`  | 5.20:1  | 4.5:1  | PASS   |
| Tag Afgerond                                                    | `--status-done-text`    | `--status-done-bg`    | 4.87:1  | 4.5:1  | PASS   |
| Error text on card                                              | `--error-11`            | `--surface`           | 6.38:1  | 4.5:1  | PASS   |
| Error text on page                                              | `--error-11`            | `--background`        | 5.73:1  | 4.5:1  | PASS   |
| Error text on error pale                                        | `--error-11`            | `--error-3`           | 5.68:1  | 4.5:1  | PASS   |
| Text in an invalid input                                        | `--text`                | `--error-3`           | 16.87:1 | 4.5:1  | PASS   |
| Success text on success pale                                    | `--success-11`          | `--success-3`         | 5.00:1  | 4.5:1  | PASS   |
| Success text on page                                            | `--success-11`          | `--background`        | 4.92:1  | 4.5:1  | PASS   |
| Warning text on warning pale                                    | `--warning-11`          | `--warning-3`         | 5.29:1  | 4.5:1  | PASS   |
| Warning text on page                                            | `--warning-11`          | `--background`        | 5.30:1  | 4.5:1  | PASS   |
| Info text on info pale                                          | `--info-11`             | `--info-3`            | 5.20:1  | 4.5:1  | PASS   |
| Info text on page                                               | `--info-11`             | `--background`        | 5.18:1  | 4.5:1  | PASS   |
| Disabled text on disabled fill (exempt, for information)        | `--text-disabled`       | `--surface-disabled`  | 4.87:1  | none   | n/a    |
| Outline on page                                                 | `--outline`             | `--background`        | 17.02:1 | 3:1    | PASS   |
| Outline on card                                                 | `--outline`             | `--surface`           | 18.97:1 | 3:1    | PASS   |
| Outline against padel fill                                      | `--outline`             | `--padel-9`           | 10.34:1 | 3:1    | PASS   |
| Outline against foosball fill                                   | `--outline`             | `--foosball-9`        | 5.44:1  | 3:1    | PASS   |
| Outline against padel pale (hovered input)                      | `--outline`             | `--padel-3`           | 17.33:1 | 3:1    | PASS   |
| Outline against foosball pale                                   | `--outline`             | `--foosball-3`        | 16.89:1 | 3:1    | PASS   |
| Outline against neutral pale                                    | `--outline`             | `--neutral-4`         | 15.76:1 | 3:1    | PASS   |
| Error outline on card                                           | `--error-9`             | `--surface`           | 3.90:1  | 3:1    | PASS   |
| Error outline on page                                           | `--error-9`             | `--background`        | 3.49:1  | 3:1    | PASS   |
| Error outline against error pale                                | `--error-9`             | `--error-3`           | 3.46:1  | 3:1    | PASS   |
| Focus ring on page                                              | `--focus-ring`          | `--background`        | 17.02:1 | 3:1    | PASS   |
| Focus ring on card                                              | `--focus-ring`          | `--surface`           | 18.97:1 | 3:1    | PASS   |
| Focus gap against the ink outline                               | `--focus-gap-color`     | `--outline`           | 18.97:1 | 3:1    | PASS   |
| Focus ring against the gap                                      | `--focus-ring`          | `--focus-gap-color`   | 18.97:1 | 3:1    | PASS   |
| Focus gap against the error outline (invalid input with focus)  | `--focus-gap-color`     | `--error-9`           | 3.90:1  | 3:1    | PASS   |
| Medal outline against gold                                      | `--ink`                 | `--medal-gold`        | 9.53:1  | 3:1    | PASS   |
| Medal outline against silver                                    | `--ink`                 | `--medal-silver`      | 11.05:1 | 3:1    | PASS   |
| Medal outline against bronze                                    | `--ink`                 | `--medal-bronze`      | 7.49:1  | 3:1    | PASS   |
| Unsaved mark outline against warning fill                       | `--ink`                 | `--warning-9`         | 9.53:1  | 3:1    | PASS   |
| Disabled outline on page (exempt, for information)              | `--border-disabled`     | `--background`        | 2.01:1  | none   | n/a    |

Lowest text pair: 4.87:1 (quiet text on the neutral pale fill). Lowest outline pair: 3.46:1 (error outline against the pale error fill). Every size of text passes at the body target, so large text passes too.

The `--rule` lines between table rows are 1.54:1 against the page. They are decoration between rows, not the edge of a control, so the 3:1 target does not apply; the table is closed by 3px ink lines.

## Type

Inter for everything, from the variable file in the repository (weights 100 to 900). Fallback: `system-ui, sans-serif`. There is no second font.

Character comes from three things:

- **Weight.** Headings and numbers are 800 or 900; body text is 500. The jump in weight replaces a display font.
- **The single-storey "a"** (`font-feature-settings: 'cv11'`) and round punctuation (`'ss03'`). Both are in the font file and make Inter rounder. Set them on `body`, and again on buttons and inputs.
- **Tabular numerals** (`font-variant-numeric: tabular-nums`) on every score, rank, count and date in a table.

| Token         | Size | Use                                                                   | Weight     | Line height |
| ------------- | ---- | --------------------------------------------------------------------- | ---------- | ----------- |
| `--text-xs`   | 12px | Table headers, "Baan 1", "Nu" (all capitals, tracking 0.06em)         | 800        | 1.3         |
| `--text-sm`   | 14px | Meta lines, counts, tags, save state, header button, tabs below 768px | 500 to 800 | 1.3         |
| `--text-base` | 16px | Names, body text, buttons, inputs, desktop tabs                       | 500 to 800 | 1.5         |
| `--text-lg`   | 18px | App name, round heading, points in the phone table                    | 800 or 900 | 1.1         |
| `--text-xl`   | 20px | Points in the desktop table, initials in a ladder avatar              | 900        | 1.1         |
| `--text-2xl`  | 24px | `h2`, score inputs                                                    | 900        | 1.1         |
| `--text-3xl`  | 32px | `h1` on a phone                                                       | 900        | 1.1         |
| `--text-4xl`  | 40px | `h1` from 768px                                                       | 900        | 1.1         |

- Sizes from `--text-lg` up get `letter-spacing: -0.025em`.
- Capitals are only used at `--text-xs`, for short labels.
- Names in a match card are weight 500, and 800 for both players of the winning pair. Names in the ranked table are 600. Points are always the heaviest text in their row.
- Tabs: weight 600, the current tab 800.
- Text is left-aligned. Only numbers in a table and the right side of a desktop match card align right.

## Shape

- **Outline:** 3px ink (`--outline-width`) on cards, buttons and inputs. 2px (`--outline-thin`) on small parts: avatars, the "Nu" mark, the level number.
- **Radius:** 8px for inputs and tags, 12px for buttons, 16px for cards, full for avatars, pills and the level number. The mix is on purpose: the smaller the part, the smaller the radius.
- **Lines:** the ranked table has no box. A 3px ink line closes the header row and the last row; 2px `--rule` lines separate the rows.
- **Marker:** an `h2` starts with a dot in the section fill with a 3px outline. It is the only decoration.
- **Icons:** simple line icons, as high as the text they sit in (1em), drawn in the text colour. Medal, star and crown are filled with a medal colour and outlined in ink.

## Depth

One shadow, described under "Signature move": `--shadow` at rest, `--shadow-hover` on hover, `--shadow-pressed` when pressed. The shadow is ink, never a tint or a blur. There are no other levels of depth: the page, a card and an input differ in colour and outline only.

A parent must leave 4px free at the right and bottom of a button, so the shadow is not cut off. Where a line or an outline follows, keep at least 4px between the shadow and that line. The desktop header does this: its row is 60px high, so the shadow of the 44px button ends 6px above the header line.

## Spacing

Steps of 4px: `--space-1` 4, `-2` 8, `-3` 12, `-4` 16, `-5` 24, `-6` 32, `-7` 48, `-8` 64.

- Inside a group: 8 or 12px. Between cards: 12px. Between a round and the next: 24px. Above an `h2`: 32px.
- Page padding 16px at the sides; content at most 768px wide.
- Card padding 12px on a phone, 16px from 768px.
- Controls are 48px high; the header button, links and the app name are 44px; tabs are 48px below 768px and 60px from 768px.

**Ranked table.** These values set the name widths that `JOURNEY.md` left open:

| Part                         | Phone (below 768px) | From 768px        |
| ---------------------------- | ------------------- | ----------------- |
| Cell padding, top and bottom | 10px                | 10px              |
| Cell padding, left and right | 8px                 | 12px, numbers 8px |
| Rank column                  | 40px, no padding    | 40px, 4px at left |
| Points column                | 60px, no padding    | fits its content  |
| Table layout                 | fixed               | automatic         |

Measured in the sample: the name gets **212px at 360px and 172px at 320px**, because the heading "Punten" needs a 60px column. The second line is a dot row (see "Components"): at both widths it reads "2 gespeeld · 2 gewonnen" with "saldo +14" on the next line.

Other measurements of the sample, at 320 and 360px: no sideways scrolling; the header is 107px high (63px from 768px); every tab fits on one line ("Toernooien" in weight 800 is 79px wide in a tab of 98px at 320px and 108px at 360px); the app name in weight 900 and the header button fit on one row; a match card leaves 189px for a name at 360px and 149px at 320px; "Wedstrijd registreren" fits on one line at 360px and wraps to two lines at 320px. `JOURNEY.md` holds the same values.

## Motion

- Only hover and press move, and only on things you can press.
- Hover: 1px up and left, shadow 5px. Press: 4px down and right, shadow 0. Both in `--duration-press` (80ms) with `--ease`.
- Colour changes (input hover) use `--duration` (120ms) with `--ease`.
- No bounce, no fade-in of content, no movement while a page loads.
- `prefers-reduced-motion: reduce`: no movement and no transition. The shadow and the input fill still change at once, so the states stay visible.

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
- The gap keeps the ring apart from the ink outline: gap against outline is 18.97:1, ring against page 17.02:1.
- Tabs draw the ring inside the tab (negative offset), so it is not cut off by the header edge.
- A match card that receives focus after saving shows the same ring.

## Components and their states

**Button, accent** (primary action in a sport section)

| State    | Look                                                                                                   |
| -------- | ------------------------------------------------------------------------------------------------------ |
| Default  | `--accent-solid` fill, ink text (weight 800), 3px outline, 12px radius, shadow                         |
| Hover    | 1px up and left, shadow 5px. Same fill                                                                 |
| Focus    | Double ring, no shadow                                                                                 |
| Pressed  | 4px down and right, no shadow                                                                          |
| Disabled | `--surface-disabled` fill, `--text-disabled` text, `--border-disabled` outline, no shadow, no movement |
| Loading  | As pressed, with a spinner in ink before the label; cannot be pressed (Phase 4 draws the spinner)      |

**Button, default** (secondary action, the header button, every button on a neutral page): the same, with a `--surface` fill.

**Input** (text, number, score, dropdown, multiselect, calendar field)

| State    | Look                                                                                                                               |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Default  | `--surface` fill, 3px ink outline, 8px radius, no shadow                                                                           |
| Hover    | `--accent-subtle` fill                                                                                                             |
| Focus    | Double ring. Pressing an input equals focus                                                                                        |
| Disabled | `--surface-disabled` fill, `--text-disabled` text, `--border-disabled` outline                                                     |
| Error    | `--error-9` outline, `--error-3` fill, and below it a message in `--error-11` (weight 700) with a warning icon. Never colour alone |

**Score input:** 64 by 48px, `--text-2xl`, weight 900, centred. The winning stored score has the `--accent-solid` fill.

**Link:** ink, weight 700, 2px underline that grows to 3px on hover, 44px high.

**Header:** `--surface` with a 3px ink line below. App name `--text-lg`, weight 900. Tabs are `--text-sm` below 768px and `--text-base` from 768px. The current tab is weight 800 with a 5px ink bar that joins the header line. Below 768px: two rows, 107px high, scrolls away. From 768px: one row, 63px high, fixed; the button sits 6px from the top so its shadow stays 6px clear of the header line.

**Match card:** `--surface`, 3px outline, 16px radius, no shadow. Top row: "Baan 1" in small capitals and the save state at the right.

| Save state       | Look                                                                |
| ---------------- | ------------------------------------------------------------------- |
| Nog geen uitslag | Dashed circle icon, quiet text                                      |
| Opgeslagen       | Check icon, quiet text; the winning pair is marked (see below)      |
| Niet opgeslagen  | Amber diamond, ink outline, ink text in weight 700, the save button |
| Save failed      | As "Niet opgeslagen", with the error message below the button       |

**Winner mark:** shown only from the stored score. Both names of the winning pair are weight 800 and each name ends with a gold star (18px, ink outline, text alternative "Winnaar"). The star stays on the line of the last word of the name. A side never shows one star for two players. The winning score has the section fill. A ladder match has one player per side, so one star.

**Dot row:** short facts on one line with a middle dot between them: the meta line under an `h1`, the second line in the phone standings, the line in a tournament card. An item never breaks inside, and a line never starts or ends with a dot: when the row wraps, the dot at the break is not shown.

**Status tag:** a label, not a control. Pale fill, no outline, no shadow, 8px radius, weight 700, an icon with its own shape.

| Tag      | Icon          | Colours                       |
| -------- | ------------- | ----------------------------- |
| Gepland  | Clock         | `--warning-3`, `--warning-11` |
| Bezig    | Play triangle | `--info-3`, `--info-11`       |
| Afgerond | Check         | `--neutral-4`, `--neutral-11` |

The three differ in icon and word, so they can be told apart without colour (checked on a greyscale render). None uses mint, pink or green, and none has an outline or a shadow, so a tag does not look like a button or like the "Nu" mark.

**"Nu" mark:** a pill in the section fill with a 2px outline, small capitals. No shadow.

**Avatar:** a circle with initials on `--accent-subtle` and a 2px outline. 25px in a match card on a phone, 28px from 768px, 75px and 100px on the ladder (3px outline). The player on level 1 has the section fill and the crown.

**Ranked table:** see "Shape" and "Spacing". Rank number weight 800; a medal (18 by 22px) next to ranks 1 to 3 with a text alternative. Points weight 900.

**Linked card** (tournament list): as a match card, plus the shadow and the hover and press movement, because it can be pressed. A card without a link has no shadow.

## Never (this project's tells at risk)

- No card inside a card. A match card holds inputs and a button, never another outlined box.
- No shadow on something that cannot be pressed, and no second shadow style.
- No gradient, blur, glow, transparency or coloured side border.
- No third accent. No accent in the header.
- No white text on a fill; no fill that darkens on hover.
- No font besides Inter. A finding that Inter is overused is accepted in advance by the user.
- No centred headings or centred body text.
- No illustrations, stickers, mascot or new image files. Icons only.

## Open questions

None. The user delegated the choices on 2026-12-23, and they are settled as follows:

- **Colour set: Mint Sticker.** Mint for padel, pink for foosball. Lime at this contrast looks like olive on a screen, and blue is the closest to a stock theme.
- **"Afgerond" stays neutral**, in quiet text so it does not outweigh the other two, and "Gepland" stays amber. Success green is 21° from mint, so a green tag would look like the padel accent.
- **The header button stays neutral**: a default (`--surface`) button on every page, also on sport pages.

Left to later phases, inside these tokens:

- Phase 4 sets the sizes of the loading spinner and the overlays of dropdown and calendar.
- Phase 5 measured the names on the real page: 212px at 360px and 172px at 320px in the phone standings, and about 120px next to the avatar in the ranking from 768px.
