# Discovery + Design: Phase 6 - Foosball pages, in code

## Artifacts Found / Current State

- `/ladder`: new page header and copy already; `Level` still has old sizes, an image crown that overlaps the intro, and no empty state.
- `/ladder/matches`: DataTable without headings, winner shown by colour only, Lara variables.
- `/ladder/matches/create`: labels not linked, no Dutch validation, date typing broken, double submit possible.
- `/ladder/rules`: already uses `Prose` in the foosball section. Only needs checking.
- Shared parts to reuse: `CardList`, `PlayerChip` (winner star), `DotRow`, `EmptyState`, `ErrorMessage`, `Crown`, the tournament form layout.

## Gaps

- PrimeReact Dropdown: Escape inside the search field selects the highlighted option instead of only closing.
- PrimeReact Calendar: a typed future date is ignored and the old value comes back on blur. Unreadable text is dropped too.
- Changing the challenger keeps a defender who is no longer allowed.

## Gate Status

DESIGN.md is locked and followed. JOURNEY.md page specs are present. Phases 1 to 5 are done.

## DW Verification

| DW-ID  | Done-When Item                             | Status  | Evidence                                                                 |
| ------ | ------------------------------------------ | ------- | ------------------------------------------------------------------------ |
| DW-6.1 | Four pages match specs, no sideways scroll | COVERED | Screenshots at 320, 360, 768, 1280; `scrollWidth` measured; copy checked |
| DW-6.2 | Labels are names; controls 44px            | COVERED | Accessibility tree by role and name; measured heights                    |
| DW-6.3 | Winner without colour                      | COVERED | Star "Winnaar" and weight; greyscale screenshot                          |
| DW-6.4 | No hard-coded colours, no blur             | COVERED | Search of the CSS; computed `filter` and `box-shadow` of the crown       |
| DW-6.5 | Empty, error, disabled pass AA             | COVERED | Screenshots and computed contrast                                        |
| DW-6.6 | Crown only on level 1, numbers readable    | COVERED | Seeded ladders; crown count; number contrast and size                    |
| DW-6.7 | Review without Critical findings           | COVERED | Separate reviewer after this build                                       |

**All items COVERED:** YES

## Design Decisions

- Ladder: fixed columns (96px, 128px on level 1), 8px apart, rows 16px; crown in the flow above the avatar, so it cannot reach the intro (JOURNEY.md).
- Match list: card with date and time, then one `PlayerChip` row per side; winner has star, heavy weight and filled score (DESIGN.md, winner mark).
- Form: `fieldset` with `legend` per group so both "Punten" fields are told apart (Nielsen #6). Validation names one problem at a time and focuses that field (Nielsen #9).
- Date: own strict parser plus `keepInvalid`, so typed text stays and a wrong date is refused on the client.

## Recommendation

BUILD
