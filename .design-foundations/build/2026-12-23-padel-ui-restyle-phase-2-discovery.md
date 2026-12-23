# Discovery + Design: Phase 2 - Visual identity

## Artifacts Found / Current State

- `DESIGN.md` did not exist. This phase wrote it. Its status is "locked (confirmed on the user's behalf; the user delegated the choice on 2026-12-23)".
- `JOURNEY.md` exists and holds the specs for the header, the shared patterns and all ten pages (Phase 1, commit 5feb7d5).
- `mocks/tournament-wireframe.html` exists: the approved grey wireframe. It has the standings above the rounds at every width, the status tag next to the rules link, no save state labels and a phone table with five columns. JOURNEY.md has since changed all four.
- No dealer ledger existed. The deal is now stored in `.design-foundations/used-dna.json`.
- Inter is in the repository as one variable file, weights 100 to 900: `public/themes/lara-light-purple/fonts/Inter-roman.var.woff2`.

## Gaps

- The wireframe cannot be reused as it is. The sample follows JOURNEY.md: rounds before standings on a phone, the tag on the meta line, save state labels, three phone columns with a second line.
- JOURNEY.md leaves the cell padding and the rank and points column widths of the ranked table open. This phase sets them and measures the name width again.
- `palette.mjs` gives no medal colours, no ink colour for outlines and no second accent ramp. All three come from extra `palette.mjs` runs (see "Design decisions"), so no colour is picked by hand.
- `palette.mjs` checks six pairs. The design uses more (ink on vivid fills, text on status tags, outlines, focus). A script computes those with the same WCAG formula.
- No browser MCP is connected. The sample is rendered with headless Chrome instead.

## Gate Status

- DESIGN.md locked: yes. The user delegated the choice on 2026-12-23 ("complete this end to end and make the choices for me"), and the orchestrator confirmed Mint Sticker on the user's behalf. The plan records this under "Decision log".
- JOURNEY.md present: yes.
- Prerequisites met: yes (Phase 1 is done and committed).

## The deal

`dealer.mjs --project blaco --date 2026-12-23 --pin family=playful-geometric --pin discipline=ledger-grid --pin signature=hard-offset-shadow --pin chroma=vivid --used .design-foundations/used-dna.json`

All five hands share the pinned cell (Playful Geometric on a Ledger Grid, variance 2 of 10) and the pinned signature. Only the hue differs: 113.67 (lime), 251.18 (blue), 28.69 (orange), 166.19 (teal), 303.7 (purple).

The dealt hue is the padel accent, because padel is the larger section. It also tints the neutral base. The foosball accent comes from a colour wheel relation with that hue.

Shared by all five, because the user fixed them:

- **Type:** Inter for everything. Weight 900 for headings and numbers, tabular numerals, tight tracking on large sizes.
- **Composition:** dealt. Playful Geometric gives the fat outlines, rounded shapes and flat fills. The Ledger Grid keeps names and numbers on calm ruled lines. It fits an app that is mostly lists and score tables.
- **Motion:** only on direct interaction. A button lifts on hover and lands on its shadow when pressed, in about 100ms.
- **Register:** calm structure for tables and forms. Expressive at three moments: the score in a match card, the medals in the standings, and the press of a button.
- **Signature:** every element you can press has one hard offset shadow that it lands on when pressed. Nothing else has a shadow.

## The five candidates

### 1. Lime Ledger (option C, first recommended, not chosen)

- **Grounding:** the optic yellow-green of a padel ball + the ruled columns of a Yahtzee score pad.
- **Colour:** seed lime 113.67, neutral paper base, triadic. Padel `#b8c200`, foosball pink `#fa179b` (hue 353.67), ink `#0d0e05`.
- **Why the hue fits:** it is the colour of the ball. That is a named content cue, which the doctrine asks for before lime is allowed.
- **Strongest:** ink text on the padel fill reaches 9.94:1, and both accents take the same ink text, so there is one rule for text on a fill. Lime and pink are 120° apart and cannot be confused. No other candidate looks less like a stock theme.
- **Weakest:** lime has three neighbours on the wheel: warning (85), medal gold and success (145). Gold and lime have the same lightness (1.04:1), so only hue and shape separate them. The pink is 31° from error red.
- **Tells:** Inter (accepted in advance by the user). Lime is the model's common default hue; the ball is the named cue. No gradient, no purple, no nested cards.
- **Why it lost:** see "Verdict". On the rendered sample the lime fill looks like olive, not like a padel ball.

### 2. Court Blue (option B)

- **Grounding:** the blue carpet of a padel court with its white lines + the flat primaries of a LEGO building booklet.
- **Colour:** seed blue 251.18, split-complementary. Padel `#0091fd`, foosball orange `#fc5d00` (hue 41.18), ink `#070e16`.
- **Why the hue fits:** most padel courts are blue.
- **Strongest:** blue and orange are the most familiar sport pairing and both read well next to medals.
- **Weakest:** blue is the safest choice and the closest to a stock theme. The padel blue is 11° from info blue (`#0eafff`), so "Bezig" cannot be blue and moves to amber. Blue text reads as a link. Ink on the blue fill is 5.97:1, the lowest of the three options. The orange is 16° from error red.
- **Tells:** Inter. Blue primary on white is close to the generic app look; the ink outlines and the orange keep it away from it.

### 3. Oranje Bal

- **Grounding:** the orange of the Dutch supporters' shirt + the banded cover of a Penguin paperback.
- **Colour:** seed orange 28.69, complementary. Padel `#ff0a0f`, foosball cyan `#00cee5`.
- **Strongest:** the warmest and loudest set.
- **Weakest, and why it is not offered:** at vivid chroma this seed is red. It sits 4° from error red (`#ff002b`), so an error could not be told from the accent. Ink on it is 4.91:1. The doctrine also warns against red as the main colour where people read scores.
- **Tells:** Inter.

### 4. Mint Sticker (chosen, the main set)

- **Grounding:** the artificial grass of a foosball field + a sheet of round price stickers.
- **Colour:** seed teal 166.19, complementary. Padel `#00d7a0`, foosball pink `#f728b2` (hue 346.19), ink `#05100b`.
- **Why the hue fits:** green is a playing field, in both sports.
- **Strongest:** the freshest set, and the highest contrast for ink on the padel fill (10.34:1). Mint and pink are true complements.
- **Weakest:** mint is 21° from success green, so a green "Afgerond" tag would look like the accent. It is the second green candidate, and green links more to foosball than to padel.
- **How the weak point is handled:** "Afgerond" is a neutral tag and "Gepland" an amber one. Success green is only used for a success message with an icon.
- **Tells:** Inter. Mint with pink is a common "fresh startup" pairing.

### 5. Bingo Paars

- **Grounding:** the purple ink of a bingo dauber + the fat numerals of an Uno card.
- **Colour:** seed purple 303.7, triadic. Padel `#9a32f0`, secondaries amber `#ff9806` and teal `#00d3c1`.
- **Strongest:** no clash with any status colour; white text on the fill is a different stance from the other four.
- **Weakest, and why it is not offered:** the app leaves a purple stock theme, and a later done-when item says no page may show its purple. `#9a32f0` sits between two of the three hexes of the catalogued purple tell. White text on it is 4.92:1.
- **Tells:** Inter, and the purple triplet (high).

## Verdict

**Mint Sticker.** It is the set in `DESIGN.md` and in `mocks/tournament-styled.html`. Court Blue (option B) and Lime Ledger (option C) are rendered as runner-ups in `mocks/tournament-styled-option-b.png` and `-option-c.png`. Candidates 3 and 5 fail an edge case of this phase and are not rendered.

**Why the choice changed.** The first recommendation was Lime Ledger, on paper: the hue of the ball and the largest distance between the two accents. The render decided otherwise:

- `palette.mjs` gives `#b8c200` as the lime fill at vivid chroma. Lime at this contrast looks like olive on a screen, not like a ball.
- Lime and medal gold have the same lightness (1.04:1), so the medals lose their place next to the accent.
- Mint keeps its colour at the same contrast: `#00d7a0` with ink text at 10.34:1, the highest of the three.
- Blue is the closest to a stock theme and forces "Bezig" off info blue.

The user delegated the choice on 2026-12-23, and the orchestrator confirmed Mint Sticker on the user's behalf.

## Token values of the runner-ups

Only these values differ from the chosen set. Type, shape, depth, spacing, motion and the functional colours are the same.

| Token                                | Mint Sticker (chosen) | B Court Blue | C Lime Ledger |
| ------------------------------------ | --------------------- | ------------ | ------------- |
| `--ink`                              | `#05100b`             | `#070e16`    | `#0d0e05`     |
| `--neutral-1` (cards)                | `#fcfdfc`             | `#fcfdfd`    | `#fdfdfc`     |
| `--neutral-3` (page)                 | `#eef1f0`             | `#eef1f3`    | `#f0f1ee`     |
| `--neutral-11` (quiet text)          | `#5e6562`             | `#5f6469`    | `#63645d`     |
| `--padel-3`                          | `#d9faea`             | `#e6f2ff`    | `#f0f4d4`     |
| `--padel-9`                          | `#00d7a0`             | `#0091fd`    | `#b8c200`     |
| `--padel-11`                         | `#007556`             | `#2a66a2`    | `#636900`     |
| `--foosball-3`                       | `#ffeaf4`             | `#ffece5`    | `#ffeaf2`     |
| `--foosball-9`                       | `#f728b2`             | `#fc5d00`    | `#fa179b`     |
| `--foosball-11`                      | `#9e3475`             | `#9c4623`    | `#a2326a`     |
| `--medal-gold`                       | `#e6ad00`             | `#e6ad00`    | `#edaa00`     |
| `--medal-silver`                     | `#bcc6c2`             | `#bec4cb`    | `#c3c4bc`     |
| "Bezig" tag (`--status-active-*`)    | info                  | warning      | info          |
| `palette.mjs` seeds, padel, foosball | 166.19 346.19         | 251.18 41.18 | 113.67 353.67 |

The full ramps come from `palette.mjs --seed <hue> --chroma vivid --scheme light`. In option B the "Bezig" tag uses the warning colours, because info blue is too close to the padel blue.

## DW Verification

| DW-ID  | Done-When Item                                                                                                           | Status  | Evidence                                                                                                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| DW-2.1 | DESIGN.md locked (token block present and direction confirmed by the user)                                               | COVERED | The token block is in DESIGN.md and the status is "locked". The confirmation was given on the user's behalf after the user delegated the choice on 2026-12-23.                                                                                         |
| DW-2.2 | All text/background pairs pass WCAG AA (≥4.5:1 body, ≥3:1 large)                                                         | COVERED | Contrast: `palette.mjs` exit 0 for every seed, plus a computed ratio for every text pair the design uses, listed in DESIGN.md with the lowest value.                                                                                                   |
| DW-2.3 | Outlines of inputs and buttons and the focus indicator reach ≥3:1; focus differs from the resting outline beyond colour  | COVERED | Contrast: computed ratios for the outline and the focus ring against the page, the card and both fills. Render: the focus state in the sample shows a second ring at a distance and no shadow.                                                         |
| DW-2.4 | Semantic aliases, both accents, functional colours, medal colours and the type scale `--text-xs` to `--text-4xl` defined | COVERED | Tokens applied: a script lists the required token names and checks each one is in the DESIGN.md block.                                                                                                                                                 |
| DW-2.5 | The three status tags stay distinguishable from both accents and from each other without relying on colour alone         | COVERED | Render: the sample shows the three tags, each with its own icon shape and word, flat and without outline, next to both accents. A greyscale screenshot checks it without colour.                                                                       |
| DW-2.6 | The styled sample renders at 360px and desktop width with no hard-coded colours outside the token block                  | COVERED | Render: screenshots at 360 and 1280px. Tokens applied: a search for colour values outside the `:root` block returns nothing, and the `:root` block equals the DESIGN.md block. Extra: no sideways scrolling at 320 and 360px, measured in the browser. |

**All items COVERED:** YES (6 of 6)

## Design Decisions

- **Ink.** Outlines, shadows and main text use one near-black, `--ink` (`#05100b`). It is the dark "on-solid" colour that `palette.mjs` returns for the seed hue, so it is tinted and not pure black. The script's `--neutral-12` (`#2b2f2d`) is too grey for a thick outline.
- **Page and cards.** The page is `--neutral-3` and cards and inputs are `--neutral-1`, so white surfaces lift from the paper without a gradient. This swaps the script's default aliases; the pairs are computed again.
- **Text on a fill is always ink.** A hover that darkens the fill fails: text on the pink step 10 is 4.32:1. So hover changes position and shadow, not colour.
- **Shadow only on things you can press** (buttons, linked cards). Match cards, inputs, tags and tables have none. This keeps the signature meaningful and keeps a status tag from looking like a button (a Phase 1 finding).
- **Focus.** A 3px ink ring at 3px distance, with the gap painted in the surface colour, and the offset shadow removed. The gap keeps the ring apart from the ink outline (edge case). Focus differs from rest by a second ring and a missing shadow, not by colour.
- **Standings as a ruled table, not a card.** This follows the Ledger Grid and avoids a page where everything is a card. Without side borders the name keeps more width on a phone.
- **Header stays neutral**, also the bar under the current tab. The sample therefore shows the foosball accent on a button, a ladder player and a highlight, not on a tab.
- **Neutral pages** (`/players`, 404, the header button) have no accent: the accent tokens fall back to the card colour and ink.
- **Status tags** use the pale step 3 of a functional colour with its step 11 text, an icon with its own shape and no outline. Vivid functional step 9 is only used for small icons, never as a fill of a control.
- **Medals** are a small disc with a ribbon next to the rank number, with an ink outline. Gold comes from `palette.mjs` seed 85 (vivid, step 9), silver is `--neutral-7` and bronze comes from seed 50 (balanced, step 9).
- **Inter with character.** Weights 500 to 900, the font's single-storey "a" (`cv11`) and tabular numerals. Checked on the render that the font file has the feature.
- **Tools.** `palette.mjs` produces every colour. The `prototype` skill recipe produces the sample.

## Changes after the first render

- **Winner mark.** One star after the second name read as one winner. Now both names of the winning pair are heavy and each name ends with its own star, which stays on the line of the last word. Checked at 320, 360, 640 and 1280px.
- **Desktop header.** The row is 60px high (was 52px), so the shadow of the header button ends 6px above the header line instead of on it. The header is 63px high from 768px.
- **Dot rows.** The meta line and the second line of the phone standings wrap between items. A line no longer ends with a dot.
- **Input hover** uses the 120ms colour transition that DESIGN.md describes; reduced motion turns it off.
- **State examples.** More room between the focus examples, and the error message fits on one line.
- **JOURNEY.md** now holds the measured header heights (107 and 63px), the tab text (14px, weight 800 for the current tab), the app name weight (900), the name width in the phone standings (212 and 172px) and the winner mark per name.

## Recommendation

BUILD
