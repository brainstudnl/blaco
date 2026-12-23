# Padel UI colour punch: a coloured sheet per page

**Summary:** Give the restyled Brainstud Padel app more punch by giving every page its own flat, bright background colour, with white stickers on top and solid black for winners and main buttons.

- **Date:** 2026-12-23
- **Status:** confirmed (direction approved by the user on the mock, 2026-12-23)
- **Builds on:** `2026-12-23-padel-ui-restyle.md` (same folder) and `DESIGN.md`. Everything there still holds unless "What changes" below says otherwise.
- **Sketch:** `mocks/colour-punch-sketch.png`, row B. The user chose row B. The sketch is rough: its colours are not final, and it still shows the ranking in yellow and the players in mint.

## Open questions

1. **Exact colour values** for the four pages, the four court stickers and the three medal rows.
2. **Resolved on the mock:** the ranking is mint and the players page yellow.
3. **Resolved by the user:** a black button has a thin white gap and then the hard black shadow.
4. **Text straight on the coloured page:** quiet grey text, error messages, the status tag next to a tournament title, and the long text of the rules pages.
5. **The 404 page** belongs to no tab. Assumption: a light neutral background.

## The problem

The user likes the sticker board vibe but finds that the app lacks punch: "it's mostly white". The outlines say sticker sheet, but the page is pale grey with near-white cards, and the accents cover very little area.

## Direction

**Reference:** an onboarding flow of an app called "osi", shared by the user. Each screen is one flat, light and bright colour (yellow, sky blue, pink). The elements on it are white with a black outline. Selected items and main buttons are solid black. Headings are large and heavy.

**One colour per page.** Switching tabs feels like flipping through sticker sheets.

| Tab        | Pages                                                                   | Background  |
| ---------- | ----------------------------------------------------------------------- | ----------- |
| Ranglijst  | `/`                                                                     | Soft mint   |
| Toernooien | `/tournaments`, `/tournaments/[id]`, `/tournaments/create`, `/rules`    | Sky blue    |
| Ladder     | `/ladder`, `/ladder/matches`, `/ladder/matches/create`, `/ladder/rules` | Soft pink   |
| Spelers    | `/players`                                                              | Soft yellow |

**White stickers.** Match cards, tournament cards, player cards, the standings table and the ladder circles are white with an ink outline. The header stays white on every page.

**Black for what counts.** The winning score, the main button, the "Nu" mark and the ladder leader's circle are solid black with light text. The leader keeps the crown and winners keep their star.

**"That's my court."** Each match card has a chunky, slightly tilted "Baan 1" sticker in the colour of its court, the same in every round. Four colours, repeating from court 5.

**Medals.** The rows of ranks 1 to 3 are gold, silver and bronze. The gold, silver and bronze number badges on the ladder stay.

## What changes from the current design rules

- Colour now says which page you are on, not which sport. The two sport accents on a neutral base go away.
- `/players` is no longer neutral.
- Light text on a fill is allowed, but only on solid black.
- Medal colours may fill a table row, not only small marks.
- The ranked table becomes a white sticker with an outline.

## What stays

- Light theme only. Inter, thick ink outlines, round shapes and hard offset shadows.
- Flat colours: no gradients, no blur, no illustrations.
- Colour is never the only signal: court, rank and status stay written out.
- WCAG AA contrast for text.
- Same content, features and pages. Phone as the lead device.

## Taste signals

- A coloured page with white stickers, over coloured cards on a light page.
- One colour per page, over one colour per sport.
- Soft, light and bright page colours, over the full-strength mint and pink.
- Solid black for selected and main elements.
- Colour by court, over a personal colour per player.
