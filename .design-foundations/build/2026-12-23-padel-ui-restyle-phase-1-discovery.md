# Discovery + Design: Phase 1 - Page specs

## Artifacts Found / Current State

- No JOURNEY.md and no DESIGN.md. The research doc, the plan and the approved greyscale wireframe (`mocks/tournament-wireframe.html`) exist.
- All ten routes exist as pages. Shared parts: `Layout` (fixed nav, one action button per section, floating theme and rules buttons), `StandingsTable`, `MatchCard`, `StatusTag`, `PlayerChip`, `Level`.
- Two rules pages are MDX with their own `h1` and no page title.

## Gaps

Differences between the plan or wireframe and the real app:

1. The empty ladder renders nothing: there is no empty state today. `/ladder` needs one in the spec.
2. `/ladder/matches` is a `DataTable` with a hidden header, with columns of at least 170px. It behaves as a list, not a table.
3. `/ladder/matches/create` has no `h1`, no saving state, and no Dutch message when a challenger has nobody to challenge.
4. The default Next.js 404 page sets its own body colours and turns black when the operating system is in dark mode. It is English.
5. Before the first score, every player on a tournament page has rank 1.
6. No page reloads by itself. A shared screen or a second phone shows new scores only after a reload.
7. At 360px the wireframe's header fits with "Nieuw toernooi". The longer foosball button "Wedstrijd registreren" was never drawn and needs a fit check.
8. The wireframe's desktop header has a focus order (brand, button, tabs) that differs from the visual order (brand, tabs, button).
9. With 9 players and 2 courts the app makes 9 rounds and 18 matches. Rounds first puts the standings far down on a phone, and later rounds still need a long scroll.

## Gate Status

- DESIGN.md: absent, which is correct. It is locked in Phase 2. This phase sets no colours, type scale or final copy.
- JOURNEY.md: this phase produces it.
- Prerequisites: research doc and approved wireframe present. Met.

## DW Verification

| DW-ID  | Done-When Item                                             | Status  | Evidence                                                                              |
| ------ | ---------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------- |
| DW-1.1 | Complete page spec for each of the ten pages               | COVERED | Script check: ten page sections, each with the six fields                             |
| DW-1.2 | Header and page header specs at 360px and desktop          | COVERED | Spec sections plus a throwaway rendering measured at 320, 360, 767, 768 and 1280px    |
| DW-1.3 | Each page spec names its section and list or table pattern | COVERED | Script check: ten "Section" and ten "Pattern" lines                                   |
| DW-1.4 | Match card fits two pairs and two inputs at 360px          | COVERED | Throwaway rendering with long names at 360 and 320px: scroll width and boxes measured |

**All items COVERED:** YES

## Design Decisions

- Structure: one shared header, one page header (`h1`, intro, page links), two patterns (card list, ranked table). The ladder levels and the two forms are named exceptions or "no list".
- Order that differs by screen width is done by rendering the stateless block twice and hiding one with `display: none` (standings, header action button). CSS `order` would break focus order (WCAG 2.4.3); two copies of `MatchCard` would hold two sets of input state.
- Save state is a text label with an icon on each match card (Nielsen #1). Score entry behaviour does not change.
- Status tags are flat labels, never on one line with links (Norman, false affordance).
- Phone standings move the counts to a second line under the name, so the name column gets the width.
- No new features. A jump link to the current round is offered to the user as a choice and is not specified.

## Recommendation

BUILD

## Production Evidence

Throwaway rendering with Inter, 3px outlines, 4px shadows and long names, kept outside the repository. It checks fit only; it is not a design.

| Width | Sideways scroll | Header height | Smallest target | "Toernooien" lines | "Wedstrijd registreren" lines | Name width in match card | Name column in table |
| ----- | --------------- | ------------- | --------------- | ------------------ | ----------------------------- | ------------------------ | -------------------- |
| 320   | none            | 100px         | 44px            | 1                  | 2                             | 178px                    | 195px                |
| 360   | none            | 100px         | 44px            | 1                  | 1                             | 218px                    | 235px                |
| 767   | none            | 100px         | 44px            | 1                  | 1                             | not judged               | not judged           |
| 768   | none            | 56px          | 44px            | 1                  | 1                             | not judged               | not judged           |
| 1280  | none            | 56px          | 44px            | 1                  | 1                             | not judged               | not judged           |

The desktop match card and full table columns are covered by the approved wireframe (`mocks/tournament-wireframe-desktop.png`).

## Revision after the Phase 1 review

Fixed in JOURNEY.md: name rule and `PlayerChip` change, 44px at every width with control sizes, tab row rule, saved state and focus target, ladder column sizes, match card budget, header from 640 to 767px, Inter as the fit assumption, 404 override.

Throwaway measurement with Inter and a 40-character name without spaces (`Wolfeschlegelsteinhausenbergerdorffvoral`), outside the repository:

| Width | Sideways scroll | Smallest target | "Toernooien" tab (text 83px, weight 700) | Match card name text | Table name width | Ladder players per row |
| ----- | --------------- | --------------- | ---------------------------------------- | -------------------- | ---------------- | ---------------------- |
| 320   | none            | 44px            | 98px, 1 line                             | 149px                | 187px            | 2                      |
| 360   | none            | 44px            | 108px, 1 line                            | 189px                | 227px            | 3                      |
| 640   | none            | 44px            | 178px, 1 line                            | 172px                | 143px, cut       | 5                      |
| 768   | none            | 44px            | 107px, 1 line                            | 236px                | 271px            | 7                      |
| 1280  | none            | 44px            | 107px, 1 line                            | 236px                | 271px            | 7                      |

Step buttons measured 44 by 48px, chip remove button 44 by 44px. The calendar size is arithmetic, not measured.

404 in dark mode, using the real `next/error` component: no override and a `body` rule both stay white on black; `html body` gives the set colours.

Not changed, as agreed with the coordinator: JTBD school, extra citations, player sort order. Also not added: the range of Rondes and the 40-player limit (a review note outside the fix list).
