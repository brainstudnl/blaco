# Discovery + Design: Phase 5 - Padel and players pages, in code

## Artifacts Found / Current State

- Shared layer from Phase 4 is in place: tokens, PrimeReact theme, header, `PageHeader`, `CardList`, `ErrorMessage`, `Prose`, `StatusTag`, `PlayerChip`, avatars and icons.
- The six pages work but keep their old layout: page CSS reads Lara variables, the create form switches at 640px, the tournament page shows the standings first at every width.
- `MatchCard` shows the save button again between a save and the reload, has no save state, winner star or focus handling.
- `StandingsTable` has no medals and no second line on a phone.
- Old copy on empty states, hints and buttons; old server messages; no Dutch message without a connection.
- `.verify` database holds players, three tournaments and ladder matches.

## Gaps

- No util for singular and plural, no dot row, no empty state component.
- The ranking table is at most 736px wide at every desktop width, so the narrow name column is not only a 768px problem.

## Gate Status

DESIGN.md locked: yes. JOURNEY.md present with page specs and final copy: yes. Phases 1 to 4 done.

## DW Verification

| DW-ID  | Done-When Item                                           | Status  | Evidence                                                                 |
| ------ | -------------------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| DW-5.1 | Six pages match specs at 360px and desktop, no scrolling | COVERED | Screenshots at 320, 360, 768, 1280; overflow, titles and copy read back  |
| DW-5.2 | Controls at least 44px; card holds names, score, save    | COVERED | Box measurements of every control at 320 and 360; long-name screenshot   |
| DW-5.3 | Scores, ranks, points tabular and heaviest               | COVERED | Computed `font-variant-numeric` and `font-weight` per row and card       |
| DW-5.4 | Empty, error, invalid, disabled, loading states          | COVERED | Forced states in the running app, screenshots, computed contrast         |
| DW-5.5 | Only shared tokens                                       | COVERED | Search of page and component CSS for colours, Lara variables, raw values |
| DW-5.6 | `/players` neutral, padel pages padel                    | COVERED | Computed accent variables and `data-section` per page                    |
| DW-5.7 | Medals next to readable rank; ties share                 | COVERED | Tournament with a tied top three; medal labels read per row              |
| DW-5.8 | Design review without Critical findings                  | COVERED | Run by the orchestrator; screenshots are the input                       |

**All items COVERED:** YES

## Design Decisions

- **Score state in a hook** (`useScoreEntry`), view in `MatchCard`, label in `SaveState`. The card keeps the submitted values as its stored score until the reload. A reload that matches them does not touch the fields, so a correction typed in the meantime survives (Nielsen #5, error prevention).
- **Winner fill on a field only while it shows the stored score.** A typed, unsaved number never looks like a winner (Nielsen #1, visibility of status).
- **Hint for a wrong total** is styled as an error (icon and text), announced politely, and linked to both fields.
- **Focus after saving** goes to the card with `preventScroll`; the ring is set with an attribute, because browsers do not show `:focus-visible` after a tap.
- **"Nu" only while a tournament is "Bezig"**, as the states in `JOURNEY.md` list it.
- **Winner star** stays with the last letters of the name, so it never starts a line and a long word can still break.
- **Ranked table:** keep all columns from 768px with avatar; number columns get 8px side padding instead of 12px. Verify the name width on the real page.
- **Breakpoint:** 768px only, mobile first (responsive.md); the two standings blocks are swapped with `display: none`.
- **Shared parts:** `DotRow`, `EmptyState`, `formatCount` with `bun test`.

## Recommendation

BUILD
