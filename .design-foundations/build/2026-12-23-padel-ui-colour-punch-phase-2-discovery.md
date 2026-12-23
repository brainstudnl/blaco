# Discovery + Design: Phase 2 - Coloured pages, in code

## Artifacts Found / Current State

- `DESIGN.md` is locked with page, court, medal row and strong roles. `src/styles/tokens.css` still holds the old `--background`, `--padel-*`, `--foosball-*` and `--accent-*` set.
- The section of a route comes from `src/utils/getSection.ts`, read by `Layout` (client navigation) and `_document.tsx` (first paint). `Layout` also marks the header `data-section="neutral"`.
- `--accent-*` is read by `globals.css`, `primereact.css`, `Round`, `Level`, `Icons`, `MatchPage`, `UserAvatar`.
- The ranked table has no box and no medal rows. Court label is small capitals. Rules text has no sheet.
- `bun test` covers helpers in `src/utils`, so the page colour function gets a test.

## Gaps

- Quiet grey straight on a page: `PageHeader` intro, `Round` resting line, `TournamentCreate` help, `MatchCreate` hint, disabled "Annuleren".
- Main button parents leave 4px: match card actions, players form row, both create forms. A main button needs 6px.
- `Level` uses `hyphens: auto`.
- `ErrorMessage` uses `--error-11`, which is for cards only.
- The rules `h1` is inside the MDX file, so a sheet below the `h1` cannot wrap the rest of the text.
- A dropdown has no check icon on its selected option. A selected calendar day has none either.
- There are no forced-colours rules; fills that carry meaning would disappear.
- An active (pressed) selected option gets the pale fill under light text.

## Gate Status

DESIGN.md locked: yes (confirmed 2026-12-23). JOURNEY.md present: yes. Phase 1 done and committed. Prerequisites met.

## DW Verification

| DW-ID   | Done-When Item                          | Status                | Evidence                                                                                      |
| ------- | --------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------- |
| DW-2.1  | Token coverage                          | COVERED               | search of `src` for colour literals outside `tokens.css`; token block compared with DESIGN.md |
| DW-2.2  | Page colour on all pages, white header  | COVERED               | computed `body` and header colours and screenshots, 11 pages at 360 and 1280px                |
| DW-2.3  | Court colour stable, court 5 as court 1 | COVERED               | computed sticker colours per round in a five-court tournament                                 |
| DW-2.4  | Card states distinguishable             | COVERED               | screenshots of all states, also in greyscale, with a failing save                             |
| DW-2.5  | Button and input states                 | COVERED               | state screenshots per page colour, forced through the debugging protocol                      |
| DW-2.6  | Contrast                                | COVERED               | computed contrast of rendered text on every page; outline and focus ratios                    |
| DW-2.7  | 320px, 44px targets, names in two lines | COVERED               | measured in Chrome at 320 and 360px                                                           |
| DW-2.8  | JOURNEY.md agrees                       | COVERED               | read through and search for stale words                                                       |
| DW-2.9  | Short page, overscroll, forced colours  | COVERED               | canvas colour, short page screenshot, forced-colours emulation                                |
| DW-2.10 | Design review                           | handled by the caller | not part of this build                                                                        |

**All items COVERED:** YES (2.10 belongs to the caller)

## Design Decisions

- One function `getPageColour(route)` returns the `data-page` value, or nothing for the neutral page. It replaces `getSection` (single source for first paint and client navigation).
- `tokens.css` becomes the DESIGN.md block, verbatim. PrimeReact component tokens sit on `:root` only (design-systems: component tier reads the alias tier).
- Main button and default button differ only in component tokens: fill, text and the two shadows.
- Court colour: one rule in the match card CSS, with a class from `(court - 1) % 4 + 1`.
- Medal and medal row share one `hasMedal` condition.
- Rules pages: the `h1` moves from the MDX file to the `Prose` component, so the rest sits on the sheet. The text on screen does not change.
- Selected option: check icon (`checkmark` on both dropdowns) and a small check on a selected day (Nielsen #6, state visible without colour).
- Forced colours: the tab bar is drawn as a border; black fills get system colours.

## Recommendation

BUILD
