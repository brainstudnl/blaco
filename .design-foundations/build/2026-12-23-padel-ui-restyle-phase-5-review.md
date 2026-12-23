# Design Review: Phase 5 - padel pages and players

## Rendered Evidence (Step 0)

- Screenshots and scripts: `.verify/out/review-5/`. Empty states: the supplied images in `.verify/out/phase-5/` (the database is not empty, so I did not re-measure them).
- Surface: the running app at `http://localhost:3100`, in my own headless Chrome: `/`, `/tournaments`, `/tournaments/1` to `/5`, `/tournaments/create`, `/rules`, `/players`, at 320, 360, 767, 768 and 1280px.
- States: score entry, wrong total, one side empty, failed save, no connection, slow save, saved, cleared, 12-12, 32 points, keyboard focus, both overlays, create and player errors (requests mocked).
- Test data: I saved and cleared scores on "Kerstpadel" only. All its matches are empty again. No player or tournament was created.

## Assessment B - Deterministic Detector

- Command: `node detect.mjs .verify/out/review-5/html/*.html > .verify/out/review-5/detect.json`
- Exit: 0
- Findings: 0 (16 rules, 11 pages)
- Opened only after Assessment A findings were frozen: YES

## Triage

- Baseline: visual and usability.
- Dispatched: interaction states and responsive layout (the named doctrine); ranked tables (checked for tabular figures and weight only).
- Not applicable: persuasion and conversion, funnel.
- Deferred: a separate copy critique. The copy was only compared with `JOURNEY.md`.
- Distinctiveness: passes. The direction can be named ("sticker-sheet scoreboard on ruled lines"): ink outlines, one hard shadow on things you can press, gold winner stars. Inter is accepted by the user.

## Cross-Pillar Findings

No Critical and no Major findings.

| Severity | Pillar    | Problem                                                                                                                                                                                                                                                                                                                   | Principle                                                            | Fix                                                                                                                                          |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Minor    | usability | `/tournaments/create`: the player list does not move when chips make the field grow. When it opens below the field at 360px, it then covers the lower chips and the help line "... spelers gekozen" (`c-overlap.png`, `c-filled.png`). Opened above the field, it does not overlap.                                       | Nielsen #1, visibility of system status                              | `src/pages/tournaments/create.tsx`: realign the panel after the selection changes, or give the chip area a maximum height with scrolling     |
| Minor    | usability | `/tournaments/create`: Escape does not close the player list, from the search field or from a checkbox. Arrow keys in the search field do not move through the options. Tab, Space and the "Sluiten" button do work, and "Sluiten" returns focus to the field. The component props for this did not change in this phase. | Nielsen #3, user control and freedom                                 | `create.tsx`: close the panel on Escape (`onKeyDown` through the panel `pt`, then the component's `hide()`)                                  |
| Minor    | usability | Match card, keyboard: after a failed save, focus is on the page body, not on "Opslaan". The next Tab goes to the next card, so retrying needs Shift+Tab.                                                                                                                                                                  | Nielsen #9, recover from errors; focus management (`interaction.md`) | `src/components/MatchCard/useScoreEntry.ts`: after a failed save, put focus back on the button if it dropped to the body                     |
| Minor    | usability | The remove icon on a player chip is an `aria-hidden` SVG: it has no name and no keyboard focus. Unticking the player in the list is the only other way.                                                                                                                                                                   | WCAG 4.1.2 and 2.1.1                                                 | `create.tsx`: use a `removeIcon` wrapped in a named, focusable button, or accept as a PrimeReact limit                                       |
| Minor    | visual    | Some type and spacing values are literals, not tokens: `font-weight: 600` in `Layout.module.css:58`, `SaveState.module.css:7` and `StandingsTable.module.css:39`; `padding: 0.875rem` (`primereact.css:392`) and `0.1875rem` (`primereact.css:848`). The screen matches `DESIGN.md`.                                      | Token coverage (DW-5.5)                                              | Add a `--weight-medium: 600` token (DESIGN.md already uses 600, but has no name for it); write both paddings with tokens or `calc()` on them |

## Requirement Fulfillment

### DW-5.1

PREMISE: "All six pages render at 360px and desktop width in line with their page specs and final copy, without horizontal scrolling."

EVIDENCE: `scrollWidth` equals the viewport width on every page at 320, 360, 767, 768 and 1280px. Headings, intros, links, titles, block order (rounds first on phone, standings first from 768px) and states match `JOURNEY.md`. No page errors or console warnings on load.

VERDICT: PASS

### DW-5.2

PREMISE: "On a 360px screen, all controls on these pages are at least 44px high, and names, score and save fit in one match card."

EVIDENCE: Save button 294 by 48px; options in the lists 44px or more; chip remove icon 44 by 44px. The only smaller measures are the link inside the rules text (the allowed exception) and the arrow part inside the 48px dropdown, which is not a separate control. With two long names per side, names, both scores, message and button stay inside one card at 360 and 320px.

VERDICT: PASS

### DW-5.3

PREMISE: "Scores, ranks and points use tabular numerals and are the heaviest text in their row or card."

EVIDENCE: `tabular-nums` on rank, counts, points and score inputs. Table: points 900, rank 800, name 600. Card: score 900 at 24px, winner names 800, other names 500.

VERDICT: PASS

### DW-5.4

PREMISE: "Empty, error, invalid, disabled and loading states render as designed and pass AA contrast."

EVIDENCE: Invalid: red outline, pale red fill, message with icon; text in the field 16.87:1. Error message 6.38:1. Disabled: grey fill and outline, no shadow, label 4.87:1. Loading: spinner, button pressed and not clickable, on the match card, create form and player form. Empty states show the final copy and the next step.

VERDICT: PASS

### DW-5.5

PREMISE: "Token coverage: these pages use only the shared tokens for colour, type, spacing, radius, outline and shadow."

EVIDENCE: A search of the CSS found no literal colour, radius, outline or shadow values. It found three literal font weights and two literal paddings (last row of the findings table).

VERDICT: PARTIAL

### DW-5.6

PREMISE: "`/players` shows the neutral base and the padel pages the padel accent."

EVIDENCE: `/players`: `data-section="neutral"`, accent `#fcfdfc`, pale `#e4e9e7`, grey avatars. Padel pages: `data-section="padel"`, accent `#00d7a0`.

VERDICT: PASS

### DW-5.7

PREMISE: "The top three players who have played show a medal next to a readable rank number, and tied players share the same medal."

EVIDENCE: Ranking: gold, silver, bronze next to 1, 2, 3, with a text alternative ("Gouden medaille"). "Gelijke stand": two gold at rank 1, two bronze at rank 3. "Kerstpadel" (unplayed): all rank 1 with 0 points and no medals. "Vrijdagmiddag": the player with 0 matches has no medal.

VERDICT: PASS

### DW-5.8

PREMISE: "design-review-agent returns no Critical findings; Major findings are resolved or explicitly accepted."

EVIDENCE: No Critical and no Major findings in this run.

VERDICT: PASS

**All requirements met:** NO (DW-5.5 is partial; everything else passes).

## Edge cases

| Edge case                         | Result                                                                   |
| --------------------------------- | ------------------------------------------------------------------------ |
| Invalid score total               | PASS: both fields marked, message, "Opslaan" disabled                    |
| Failed save                       | PASS: values kept, message, button enabled again (see the focus finding) |
| Tied top three                    | PASS: shared rank and medal                                              |
| 32-point match                    | PASS: 17 fills 15, 32 fills 0, 33 is refused                             |
| Unplayed, partly played, finished | PASS: "Gepland", "Bezig" with "Nu", "Afgerond" without "Nu"              |
| Two long names per side at 360px  | PASS: full names, no overflow                                            |
| Empty states                      | PASS, from the supplied screenshots                                      |

Score entry behaviour: the other side fills in by itself, the button appears only after a change, and unsaved input on one card stays when another card is saved.

## Notes (non-blocking)

- While saving, the button keeps the label "Opslaan" and has no `aria-busy`, so a screen reader is not told that it is saving.
- Long names are cut with an ellipsis in the tables, as `JOURNEY.md` allows.
- At 360px the status tag sits above the meta line, not on the same line as in the `JOURNEY.md` sketch.
- Long words in names break in the middle ("Vanderbroekhuizenstraat / mans"), as the name rule prescribes.

**Verdict: PASS** - no blockers. DW-5.5 is partial on five literal values that do not change what is on screen. If DW-5.5 must be met to the letter, fix those first.
