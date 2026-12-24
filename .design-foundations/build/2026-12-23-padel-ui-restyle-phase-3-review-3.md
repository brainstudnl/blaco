# Design Review: Phase 3 - interface copy

**Verdict: FAIL.** Blocker: DW-3.2 (a rejected date gives no message; see Major 1).

## Rendered evidence

- Screenshot: none. This is a spec-only phase. Copy was read from `JOURNEY.md` and compared with `src`.
- Heading fit: measured in headless Chrome with a temporary profile, `Inter-roman.var.woff2` loaded, `cv11` and `ss03` on.
- Deterministic detector: N/A (no rendered artifact).
- Doctrine: `content-design.md` and its `microcopy-patterns.md`.

## Findings

### Critical

None.

### Major

**1. A typed date is replaced by now without a word** (`JOURNEY.md` "Date field", lines 780-783)

The spec says typed text in "Gespeeld op" is never kept: a typed past date and a typed future date both become the current date and time, and "No message appears." Someone who types yesterday's date and presses "Opslaan" registers the match with the wrong time and is not told. This is an error that reaches the user and says neither what happened nor how to fix it (DW-3.2; Nielsen #1 and #9; Yifrah, what happened and how to fix). I did not re-test the PrimeReact behaviour; this rests on the spec's own description.

Fix, either: make the field pick-only (`readOnlyInput`), so the error cannot happen and no text is needed; or add the help line "Kies datum en tijd in de kalender." and show "Die datum is niet gelezen. Kies datum en tijd in de kalender."

**2. The empty ranking names the wrong next step once a tournament exists** (line 448)

"Nog geen wedstrijden gespeeld. Start een toernooi om de ranglijst te vullen." The ranking is empty until a score is stored (`RankingService.getRanking` counts scored matches only). So right after the first tournament is created, the page tells the user to start a tournament, although the next step is to play and enter a score. Following the text creates a second tournament (microcopy patterns, first-use empty state; Nielsen #2).

Fix, one text that holds in both states: "Nog geen uitslagen. Vul in een toernooi de eerste uitslag in en de ranglijst verschijnt." The page link "Bekijk de toernooien" leads there, and the header button still starts one.

### Minor

**3. The ladder error's fix does not work on an outdated page** (line 191)

"Kies een andere uitgedaagde." The dropdown offers only valid opponents, so one way to get this message is that the ladder changed after the page loaded. The list is then outdated and another pick from it can fail again (Nielsen #9). Fix: "De ladder is veranderd of deze uitdaging mag niet. Herlaad de pagina en kies opnieuw."

Related, for the build: in `create.tsx`, changing the challenger keeps a defender who is no longer allowed. The field then looks empty, "Kies een uitgedaagde." does not fire, and the server message appears instead. Clear the defender when the challenger changes.

**4. "Toernooi starten" produces a tournament tagged "Gepland"** (lines 93, 105, 568)

The button says the tournament starts; the next screen says it is only planned (status is `planned` until the first score). Nielsen #4, consistency. Fix: change the tag to "Nog niet begonnen", or the button to "Toernooi maken" (and the two "Start ... toernooi" texts with it).

**5. "Kies 1 tot 2 banen" reads oddly and repeats the first sentence** (line 205)

With `{courts}` = 2 the message is "Met 8 spelers speel je op 1 tot 2 banen. Kies 1 tot 2 banen." Plain language (Redish). Fix: "Met {players} spelers speel je op maximaal {courts} banen. Kies minder banen." The server also rejects 0, which the form's minimum of 1 prevents.

**6. "Getallen die samen {points} punten zijn" is stiff** (line 194)

Numbers are not points. Fix: "Vul twee hele getallen in die samen {points} zijn."

**7. Missing comma in the create intro** (line 565)

"... de punten die je scoort tellen voor jezelf." Dutch punctuation puts a comma between the two verbs: "die je scoort, tellen voor jezelf."

**8. "registreren" is a second verb for saving a ladder match** (lines 91, 103, 760, 766)

The term table gives "opslaan" for keeping a ladder match, while the header button and heading say "Wedstrijd registreren". It works as "open the form" against "save", but the table should say so: add a row for "registreren" (line 91 is where a reader looks).

## Edge cases

| Case                              | Result                                                                                                                                                                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server message in its own wording | Handled. Every `ValidationError`, `NotFoundError` and 500 message in `src` is listed as kept, reworded or unreachable; the English ones are accounted for. See Minor 3 and 6 for wording. |
| Joke that hides the next step     | Handled. "De banen zijn nog leeg." and "Het wachten is op de eerste wedstrijd." each have a plain link; "mag opscheppen" is in the intro, apart from the empty state.                     |
| Singular and plural               | Handled. The count table covers speler, baan, wedstrijd and rust, including 0 and 1. Point totals are at least 4, so "1 punten" cannot occur.                                             |

## Requirement fulfillment

### DW-3.1

PREMISE: "Every page spec contains its final heading, page title, intro and empty state where the page has one ("none" is a valid value)."

EVIDENCE: All ten page specs have a Copy table with Title, Heading, Intro and Empty state, with "none" where there is none. `/players` and `/ladder` included; `/ladder` gives three intro variants. The two rules headings match the MDX files ("Padel Americano", "De laddercompetitie").

VERDICT: PASS

### DW-3.2

PREMISE: "Every empty state names the next step (in its text or in the link next to it), and every error that can reach the user says what happened and how to fix it."

EVIDENCE: All page and overlay empty states name a step, and the listed client and server messages say what to do. Two gaps: the rejected typed date shows nothing (Major 1), and the ranking's named step is wrong while a tournament without scores exists (Major 2).

VERDICT: FAIL

### DW-3.3

PREMISE: "The copy uses one term per concept across both sections. (The fixed text of public/rules.mdx and public/ladder-rules.mdx is excluded.)"

EVIDENCE: "wedstrijd", "uitslag", "punten", "speler", "stand", "ranglijst", "ladder" and "trede" are used consistently. No interface text uses "match", "potje", "bewaren", "level", "niveau" or "deelnemer". "Americano" appears only where the format is explained. "scoort" in the create intro is the verb, not the noun. Minor 4 and 8 are the only loose ends.

VERDICT: PASS

### DW-3.4

PREMISE: "Every heading fits at 360px in the DESIGN.md type scale within two lines. (Names of tournaments made by users are excluded. Measure in the browser with public/themes/lara-light-purple/fonts/Inter-roman.var.woff2.)"

EVIDENCE: 328px available (360 minus 2 x 16). `h1` at 32px, `h2` at 24px, weight 900, tracking -0.025em, line height 1.1.

| `h1`                  | Width on one line | Lines |
| --------------------- | ----------------- | ----- |
| Ranglijst             | 136px             | 1     |
| Toernooien            | 175px             | 1     |
| Nieuw toernooi        | 232px             | 1     |
| Padel Americano       | 264px             | 1     |
| Spelers               | 118px             | 1     |
| Ladder                | 109px             | 1     |
| Gespeelde wedstrijden | 355px             | 2     |
| Wedstrijd registreren | 329px             | 2     |
| De laddercompetitie   | 312px             | 1     |

All `h2` size texts are one line, the widest being "Uitgedaagde" at 150px: Rondes, Stand, Uitdager, Uitgedaagde, Zo werkt het, Punten, Serveren, De stand, Regels, and "Ronde 40" (an `h3`, smaller in use). The dot before an `h2` leaves ample room. "Wedstrijd registreren" misses one line by under 1px.

VERDICT: PASS

**All requirements met:** NO

## Notes (non-blocking)

- Outside the copy: `createLadderMatch` swaps the two players' levels, so while everyone is on level 10 a match changes nothing and the "new ladder" state never ends unless levels are set by other means. Worth checking before "Als je wint, is die plek van jou" is relied on.
- No pixel evidence for wrapping of body copy, buttons or error messages; only headings were measured.
