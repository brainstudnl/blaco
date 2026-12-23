# Discovery + Design: Phase 3 - Dutch copy

## Artifacts Found / Current State

- `JOURNEY.md` has a spec for all ten pages. Its copy is today's Dutch text or a draft marked "concept". No page spec has a page title, and the term for a match result changes between "uitslag" and "score".
- `DESIGN.md` is locked (Mint Sticker). It splits the table and card values at 640px.
- App code: page titles use three patterns (`| Brainstud Padel`, `| Brainstud`, `| Ladder`), one title has none, both rules pages have no title, the avatar alt text is English, and no PrimeReact locale is set, so overlays are English.
- Server messages are in `src/services/LadderService.ts`, `PlayerService.ts`, `TournamentService.ts`, and the fallback in `src/utils/api.ts` and `src/utils/sendJson.ts`.

## Gaps

- The phase 1 review found five wording problems in `JOURNEY.md` (column sets, plural of the resting line, saldo example, "hidden header", two form breakpoints).
- PrimeReact's multiselect close button reads `localeOption('close')`, which the English locale does not define at the top level, so the button has no name.
- A new ladder has everyone on level 10. A win swaps the two levels, so nothing moves. This is app behaviour, outside this phase. The copy must not promise a new place there.

## Gate Status

DESIGN.md is locked. JOURNEY.md is present. Phases 1 and 2 are committed. Prerequisites are met.

## DW Verification

| DW-ID  | Done-When Item                                                         | Status  | Evidence                                                                                      |
| ------ | ---------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------- |
| DW-3.1 | Every page spec has final heading, page title, intro and empty state   | COVERED | Script over the ten page specs: each has a copy table with Title, Heading, Intro, Empty state |
| DW-3.2 | Every empty state names the next step, every error says what and how   | COVERED | A list of every empty state and error with its next step or fix                               |
| DW-3.3 | One term per concept across both sections                              | COVERED | Term table in Shared rules, plus a search for dropped terms in the Dutch strings              |
| DW-3.4 | Every heading fits at 360px in the DESIGN.md type scale within 2 lines | COVERED | Headless Chrome with Inter: line count per heading at 360px (and 320px as extra)              |

**All items COVERED:** YES

## Design Decisions

- **Voice.** Colleague to colleague, "je". One light touch per page at most, only in intros and empty states. Headings stay plain because the header links point to them (Yifrah: clarity before wit; Podmajersky: voice stays, tone follows the moment).
- **Change little.** Existing plain copy stays unless it is unclear, inconsistent or English.
- **Titles:** `<page> | Brainstud Padel`; the rules pages are "Spelregels padel" and "Spelregels ladder".
- **Terms:** "uitslag" is the result of a match, "punten" the number one side gets. "Score" leaves the interface.
- **Server messages:** keep them; change wording only where the message gives no way out or uses a dropped term.
- **Avatar alt text:** empty. Every avatar stands next to the visible name (WCAG 1.1.1, decorative image).
- **One breakpoint at 768px.** Compact table, block order, match card, both create forms, player columns and the DESIGN.md table and card values all switch with the header. This removes the "between" width.

## Recommendation

BUILD

## Review fixes

The first review failed DW-3.2. Each server message that a form can trigger in theory now ends with what to do, the same rule has one sentence in every service, and the empty selection text names the next step. A tournament is "toernooi" in the server messages too.

The second review led to more fixes: data-dependent values are written as placeholders in braces, the two general failure messages fit every form, "potje" is gone, a separate hint covers an empty score side, and the date field's real behaviour is written down. A test render of the calendar with the app's settings showed that every typed value, past or future, is replaced by the current date and time.
