# Design Review: Phase 3 - Interface copy (review 2)

## Rendered Evidence

- Screenshot: none. Spec-only phase: the artifact is the copy in `JOURNEY.md` (ten page specs, shared texts, error tables) and the type scale in `DESIGN.md`.
- Source compared: `src/services/TournamentService.ts`, `src/services/LadderService.ts`, `src/services/PlayerService.ts`, `src/utils/api.ts`, `src/utils/sendJson.ts`, `src/domain/ladder.ts`, `src/pages/tournaments/create.tsx`, `public/rules.mdx`, `public/ladder-rules.mdx`.
- Browser measurement (DW-3.4): headless Chrome with a temporary profile at `/tmp/dw34-review/profile`. Inter-roman.var.woff2 from the repository loaded (`document.fonts.check` true for every row). Content width 328px (360px minus 16px side padding on each side). Headings measured with the DESIGN.md phone sizes: h1 32px weight 900, h2 24px weight 900, h3 18px weight 900, letter-spacing -0.025em, line-height 1.1, features `cv11`, `ss03`.

## Assessment B: Deterministic detector

- Command: not run. Spec-only phase with no rendered `.html`, so `detect.mjs` is N/A.
- Exit: N/A (no rendered artifact).
- Findings: N/A.

## Triage

- Baseline: content-design doctrine (`content-design.md`: error formula, empty-state next step, one term per concept, plain language, cite the principle). This is a copy review, so the visual and usability baselines are not dispatched.
- Dispatched: content-design only. Signal present: microcopy (error messages, empty states, button labels, form labels, overlay texts).
- Not applicable: visual (no pixels), data-viz (no charts), journey (only copy checked, IA not in scope), behavioral and deceptive-patterns (no persuasion copy).
- Deferred: none.

## Cross-Pillar Findings (ranked)

### Critical

| #   | Pillar         | Problem                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Principle                                                                                                           | Fix                                                                                                                                                                                    |
| --- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1  | content-design | The wrong-total hint is written as final copy with a fixed 24: "Het totaal moet 24 punten zijn. Pas de punten aan." (JOURNEY, Error messages, "Match card: total wrong or side empty"; Match card "Save state", "Wrong total"). Tournaments have 16, 21, 24 or 32 points (`src/pages/tournaments/create.tsx` `POINTS_OPTIONS = [16, 21, 24, 32]`; JOURNEY create-page spec "choices 16, 21, 24, 32"), and the real total is `points_per_match` (`TournamentService.ts`). For a 16-point tournament the hint is false and blocks a correct score: the user cannot save a valid result. | Yifrah: an error states what happened accurately and never dead-ends (content-design Rules, error formula). DW-3.2. | Write the copy with a placeholder: "Het totaal moet {punten} punten zijn. Pas de punten aan.", filled from the tournament's `points_per_match`. Say in the spec that 24 is an example. |

### Major

| #   | Pillar         | Problem                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Principle                                                                                                                 | Fix                                                                                                                                                                                                               |
| --- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1  | content-design | The ladder rule "Gespeeld op (date and time, now by default, not in the future)" (JOURNEY `/ladder/matches/create`, Content block 4) has no error text in either error table. The source enforces only an invalid date ("Vul in wanneer de wedstrijd is gespeeld." for NaN, `LadderService.ts`), not a future date, so the rule has no message if the form or a later check blocks it. The form also sets `noValidate`, so the browser bubble does not cover it. | Yifrah formula: cause and fix; Nielsen #9 (error recovery). DW-3.2.                                                       | Add an error text, for example "Gespeeld op kan niet in de toekomst liggen. Kies de datum en tijd waarop de wedstrijd is gespeeld.", and add the check to the spec or drop the rule.                              |
| M2  | content-design | "Opslaan is niet gelukt" is used on every form, including "Toernooi starten" (tournament create) and "Toevoegen" (players). The spec applies it to "No connection, on every form" and to the `sendJson` and `api.ts` fallback. The term table (JOURNEY "Terms") reserves "opslaan" for "a score or a ladder match", so the message names an action the user did not take.                                                                                        | Nielsen #4 (consistency); one word per concept (JOURNEY "Terms", DW-3.3). DW-3.2 (names the wrong action).                | Use the form's own label: "Toernooi starten is niet gelukt. Probeer het opnieuw." and "Toevoegen is niet gelukt. Probeer het opnieuw." Keep "Opslaan is niet gelukt" for the match card and the ladder form only. |
| M3  | content-design | The empty state of `/ladder/matches` reads "Nog geen wedstrijden gespeeld. Tijd voor een potje." The term table lists "potje" under "Not" for "wedstrijd". The footnote makes it the "one playful exception", but DW-3.3 excludes only `rules.mdx` and `ladder-rules.mdx`, so the exception does not apply to this requirement.                                                                                                                                  | One word per concept (DW-3.3). Voice rule: at most one joke per page, which the spec already spends on this page's intro. | Use "Nog geen wedstrijden gespeeld. Tijd voor de eerste wedstrijd." (the link "Wedstrijd registreren" stays as the next step).                                                                                    |

### Minor

| #   | Pillar         | Problem                                                                                                                                                                                                                                                                                                             | Principle                                                 | Fix                                                                          |
| --- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------- |
| m1  | content-design | "Met … spelers speel je op 1 baan. Kies 1 baan." tells the user to choose a court count, but the spec disables "Banen" in exactly that state ("One court possible: Banen disabled"). The fix points at a control the user cannot use. Rarely reachable.                                                             | Yifrah: "how to fix" must be an action the user can take. | "Met … spelers speel je op 1 baan." with no fix line, or "Banen staat op 1." |
| m2  | content-design | "Kies een aantal punten per wedstrijd van 4 tot 99." is listed as "stays as it is", but the form offers only 16, 21, 24 and 32. The range is wrong for the UI, though the message is not reachable from the form.                                                                                                   | Plain language, accurate content.                         | "Kies 16, 21, 24 of 32 punten."                                              |
| m3  | content-design | The count rule does not say which number sets the noun. The rows follow the total ("1 van 18 wedstrijden gespeeld", "0 van 1 wedstrijd gespeeld"), but the rule says only "Pick the singular for exactly 1". The column header "Plural (also for 0)" contradicts "0 van 1 wedstrijd" placed in the singular column. | Plain language; edge case "singular and plural counts".   | State: "The number after 'van' decides the noun." Fix the column header.     |
| m4  | content-design | The wrong-total hint also covers "side empty", but the spec does not say when a side can be empty (typing one score fills the other), and "Het totaal moet … zijn" does not say that a side is missing.                                                                                                             | Yifrah: the message says what happened. DW-3.2.           | Separate text, for example "Vul de punten van beide kanten in."              |

## Requirement Fulfillment

### DW-3.1

PREMISE: "Every page spec contains its final heading, page title, intro and empty state where the page has one ("none" is a valid value)."
EVIDENCE: All ten page specs have a Title row, a Heading row, an Intro row and an Empty state row, each with a final value or "none". Examples: `/` Title "Ranglijst | Brainstud Padel", Intro "De punten van alle toernooien bij elkaar. Wie bovenaan staat, mag opscheppen.", Empty "Nog geen wedstrijden gespeeld. Start een toernooi om de ranglijst te vullen."; `/tournaments/[id]` Intro is the meta line, Empty "none: the page always has rounds and players"; `/ladder` has three intro variants (normal, new ladder, empty) and an empty state; `/rules` and `/ladder/rules` Heading "from the MDX file" (verified: `public/rules.mdx` line 1 "# Padel Americano", `public/ladder-rules.mdx` line 1 "# De laddercompetitie").
VERDICT: PASS
Note: the `/rules` title ("Spelregels padel") and its h1 ("Padel Americano") differ. This is not a requirement failure.

### DW-3.2

PREMISE: "Every empty state names the next step, and every error that can reach the user says what happened and how to fix it."
EVIDENCE: Empty states: all name a next step (text plus link) except the two pages that have none ("none"). Verified: "De banen zijn nog leeg." → "Start het eerste toernooi"; "Een toernooi heeft minimaal 4 spelers nodig." → "Voeg eerst spelers toe"; "Nog niemand op de lijst. Voeg jezelf als eerste toe."; "Er staat nog niemand op de ladder." → "Voeg spelers toe"; "Voor een wedstrijd heb je twee spelers nodig." → "Voeg eerst spelers toe"; "Nog geen wedstrijden gespeeld. Tijd voor een potje." → "Wedstrijd registreren".
Errors that fail: (a) M1, the future-date rule has no error text; (b) C1, "Het totaal moet 24 punten zijn" states a false value for 16, 21 and 32 point tournaments; (c) M2, "Opslaan is niet gelukt" names the wrong action on the tournament and player forms. Server messages mapped in the "changes" table all name a fix (verified against `TournamentService.ts`, `LadderService.ts`, `PlayerService.ts`).
VERDICT: FAIL

### DW-3.3

PREMISE: "The copy uses one term per concept across both sections. (The fixed text of public/rules.mdx and public/ladder-rules.mdx is excluded.)"
EVIDENCE: Consistent: wedstrijd, uitslag, punten, stand, ranglijst, ladder, speler, ronde, baan, rust, uitdager, uitgedaagde, toernooi. No "match", "score" or "level" appears in user-facing copy (checked the quoted copy in JOURNEY). Inconsistent: (a) "Tijd voor een potje." (`/ladder/matches`) uses "potje", which the term table lists under "Not" for wedstrijd (M3); (b) "Opslaan is niet gelukt" is used for "Toernooi starten" and "Toevoegen" although the term table reserves "opslaan" for a score or a ladder match (M2).
VERDICT: FAIL

### DW-3.4

PREMISE: "Every heading fits at 360px in the DESIGN.md type scale within two lines. (Names of tournaments made by users are excluded. Measure in the browser with public/themes/lara-light-purple/fonts/Inter-roman.var.woff2.)"
EVIDENCE: Measured in headless Chrome, Inter-roman.var.woff2 loaded, content width 328px:

| Heading (page)                                 | Tag, size | Lines  | Overflow |
| ---------------------------------------------- | --------- | ------ | -------- |
| Ranglijst (/)                                  | h1 32px   | 1      | none     |
| Toernooien (/tournaments)                      | h1 32px   | 1      | none     |
| Nieuw toernooi (/tournaments/create)           | h1 32px   | 1      | none     |
| Padel Americano (/rules, MDX)                  | h1 32px   | 1      | none     |
| Spelers (/players)                             | h1 32px   | 1      | none     |
| Ladder (/ladder)                               | h1 32px   | 1      | none     |
| Gespeelde wedstrijden (/ladder/matches)        | h1 32px   | 2      | none     |
| Wedstrijd registreren (/ladder/matches/create) | h1 32px   | 2      | none     |
| De laddercompetitie (/ladder/rules, MDX)       | h1 32px   | 1      | none     |
| Rondes, Stand (/tournaments/[id])              | h2 24px   | 1 each | none     |
| Uitdager, Uitgedaagde (/ladder/matches/create) | h2 24px   | 1 each | none     |
| Ronde 1 (/tournaments/[id])                    | h3 18px   | 1      | none     |

Every heading is within two lines and `scrollWidth` equals `clientWidth` (328px) for all rows. Tournament names are excluded per the requirement.
VERDICT: PASS

## Edge cases

- Server error in its own wording: PASS. Every message from `src/services` and `src/utils` that reaches the page is in the "stays" or the "changes" table, and the fallbacks in `sendJson.ts` and `api.ts` are covered. The English RangeErrors are checked first by `TournamentService` (verified for player count, courts, rounds and points). Remaining issues: m2 (range), and the claim that "Method … is not allowed" is unreachable is stated, not checked.
- Joke that hides the next step: PASS. Both jokes ("De banen zijn nog leeg.", "Tijd voor een potje.") carry a link to the next step. The "potje" term problem is separate (M3).
- Singular and plural counts: PASS with note (m3). The table covers 1 speler / 9 spelers, 1 baan / 2 banen, 0 van 1 wedstrijd / 1 van 18 wedstrijden, rust 1 / rusten 3, and "2 van minimaal 4 spelers gekozen".

## Notes (non-blocking)

- Required-field messages ("Kies een uitdager.", "Vul een naam in.", "Kies de spelers die meedoen.") name the fix but not the cause. The cause is obvious from the field, so I did not count them as failures. A stronger form would name the cause as well.
- "Een toernooi heeft minimaal 4 spelers nodig. Kies er minimaal 4." repeats the same fact in both sentences. Harmless.
- Page title and h1 differ on `/rules` ("Spelregels padel" versus "Padel Americano") and on `/ladder/rules` ("Spelregels ladder" versus "De laddercompetitie"). The page link "Spelregels" lands on a heading with another name. Not a stated requirement.
- The 404 page and the framework error page are outside the scope of this review.
- Dutch spelling and grammar: no spelling or grammar errors found in the quoted copy.
- Source differences that the spec states (for example the future-state error texts and the "Uitslag wissen" label) are not defects.

**All requirements met:** NO

## Issues (FAIL)

1. C1, the wrong-total hint with a fixed 24, is wrong for 16, 21 and 32 point tournaments. Critical / content-design / Yifrah cause and fix, never dead-ends / DW-3.2. Fix: placeholder from `points_per_match`.
2. M1, the future-date rule has no error text. Major / content-design / Yifrah / DW-3.2. Fix: add copy and check, or drop the rule.
3. M2, "Opslaan is niet gelukt" on tournament and player forms. Major / content-design / Nielsen #4, term table / DW-3.3 and DW-3.2. Fix: use the form's own action label.
4. M3, "Tijd voor een potje." uses a term the term table forbids. Major / content-design / one term per concept / DW-3.3. Fix: "Tijd voor de eerste wedstrijd."

**Verdict: FAIL. Blockers: DW-3.2 (C1, M1), DW-3.3 (M2, M3).**

Returned line: DESIGN-REVIEW FAIL. Report written to /Users/mathijs/Code/blaco/.design-foundations/build/2026-12-23-padel-ui-restyle-phase-3-review-2.md.
