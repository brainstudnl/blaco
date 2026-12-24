# Design plan: Padel UI restyle

**Date:** 2026-12-23
**Status:** complete
**Started:** 2026-12-23 16:39
**Track:** Standard
**Entry stage:** Discover (no DESIGN.md or JOURNEY.md existed)
**Completed:** 2026-12-23 20:09
**Duration:** 3h 30m
**Source:** `.design-foundations/research/2026-12-23-padel-ui-restyle.md`
**Branch:** `padel-ui`

## Context

**Problem:** Brainstud Padel looks like a stock PrimeReact demo and its pages do not match each other. It gets a chunky, bright, playful identity, so colleagues experience the padel tournaments and the foosball ladder as one product while names, scores and ranks stay easy to read.

**Success criteria:**

- All ten pages use the shared tokens and layout rules; nothing shows the stock theme.
- Text passes WCAG AA; outlines of inputs and buttons reach 3:1 against their background.
- Keyboard focus is visible and distinct from the resting outline.
- Score entry works on a phone, controls are at least 44px high, tables stay readable on narrow screens.
- The result is shipped code on `padel-ui`, not only design files and mocks.

**The ten pages:** `/`, `/tournaments`, `/tournaments/[id]`, `/tournaments/create`, `/rules` (padel); `/players` (shared); `/ladder`, `/ladder/matches`, `/ladder/matches/create`, `/ladder/rules` (foosball).

## Constraints

These hold in every phase.

- **Font: Inter for everything** (user decision, 2026-12-23). It replaces the separate display font in the research doc. A detector or reviewer finding that Inter is an overused font is accepted in advance; do not swap the font to clear it.
- **Look:** thick ink outlines, rounded shapes, flat bold colours on a light base, hard offset shadows. No gradients, no blur. Light theme only.
- **Accents:** one for padel, one for foosball, a neutral base for the header and `/players`.
- **Playfulness:** medals or a crown, lighter Dutch copy, small hover and press movement. No illustrations, stickers, mascot, new image assets beyond simple icons, or Brainstud house style.
- **Scope:** same features, content and pages. Layout within a page may change; pages are not reorganised.
- **Stack:** Next.js 14 pages router, PrimeReact 10, CSS modules, `src/styles/globals.css`.
- **Repository checks stay green after every phase:** lint, format, tests and build. The format check also covers Markdown, HTML and JSON, so DESIGN.md, JOURNEY.md, `mocks/` and the files in `.design-foundations/` need Prettier formatting.
- **Commits:** one sentence on one line, without a body or trailers. This user rule replaces the multi-line commit template of the build command; gate and review metadata goes in the execution log below.

## Chosen approach

Fix the page structure first, then lock one visual identity, then turn it into tokens, an own PrimeReact theme and a shared layout in code. Pages are restyled only after that shared layer exists, so no page invents its own values. A last phase compares all ten pages side by side.

```
1 → 2 → {3, 4} → {5, 6} → 7
```

Gates: JOURNEY.md page specs exist before any page design. DESIGN.md is locked before tokens, theme or styled pages. Phases in braces do not depend on each other; the build command still runs them one at a time.

## Mock scope

The mock runs before Phase 1, so neither JOURNEY.md nor DESIGN.md exists yet. It is a flagged greyscale wireframe of two things, drawn from this plan instead of from page specs:

1. the header proposal from Phase 1, at 360px and desktop width;
2. a tournament page with one round of match cards and the standings, at the same widths.

The user judges two points on it: does the phone lead, and does the navigation pattern work. The outcome feeds Phase 1. Colour, type and all other pages are not judged here.

**Outcome (2026-12-23):** the user approved the direction on `mocks/tournament-wireframe.html`: the phone leads, and the navigation pattern stays. Review: `.design-foundations/build/2026-12-23-padel-ui-restyle-mock-review.md`.

## Rejected approaches

- **Override the variables of the Lara theme.** Outline, shadow and radius are spread over the rules of that theme, so overrides would fight about 230 KB of CSS for eight visual components.
- **PrimeReact unstyled mode.** It also drops the structural styles of the overlays, calendar and table, which would then have to be rebuilt.
- **Restyle page by page without a shared layer.** That is how the pages drifted apart.

---

### Phase 1: Page specs

**Stage:** Discover
**Model:** sonnet
**Doctrine:** journey, usability
**Gate:** Standard

**Goal:** Fix the structure of all ten pages, the header, the phone navigation and the place of the rules links.

**Scope:**

- IN: a short Job section, IA, two flows (enter a score between rounds; look up who plays next), and page specs for the ten pages plus the shared header.
- OUT: colours, type and final copy; new pages or features; journey-map research.

**Constraints:**

- Phone leads (approved on the mock).
- On a phone the tournament page shows the rounds before the standings; desktop keeps the standings on top (user decision). Reading and focus order must follow the visual order at both widths.
- On a phone the header scrolls away with the page instead of staying fixed.
- On a phone each pair in a match card sits on its own row with its score to the right, as in the mock.
- Settle the remaining mock findings: tell saved and unsaved scores apart, keep a status tag from looking like a button, and limit wrapped names in the phone standings.
- Header proposal: app name and the section's action button on the top row, the four links as a tab row below. "Spelregels" becomes a link in the page header, below the shared header, on padel and foosball pages. It replaces the floating icon.
- `/players` and the 404 page keep today's action, "Nieuw toernooi", in neutral styling and show no rules link.
- Every page gets one left-aligned `h1`. Today `/ladder` is centred, and `/ladder/matches` and `/ladder/matches/create` have none.
- One list pattern and one table pattern across both sections.
- Below 640px `StandingsTable` hides three columns on `/` and two on the tournament page. Decide per column whether it stays hidden or is adapted, and record why.

**Edge cases:** 360px width, and no sideways scrolling at 320px; long player and tournament names; an odd number of players resting; empty ranking, tournament list, ladder, match list and player list; fewer than four players on `/tournaments/create`; the default 404 page.

**Produces:** JOURNEY.md, including `## Page specs`
**Depends on:** research doc | **Unlocks:** Phases 2, 3, 4, 5, 6

**Done when:**

- [ ] DW-1.1: JOURNEY.md `## Page specs` has a complete entry for each of the ten pages: purpose, entry points, content blocks in order, states, primary action, exit.
- [ ] DW-1.2: The header spec shows the app name, four links and action button, and the page header spec shows the title and rules link, at 360px and at desktop width, with every target at least 44px high and "Toernooien" on one line.
- [ ] DW-1.3: Each page spec names its section (padel, foosball or neutral) and its list or table pattern.
- [ ] DW-1.4: The match card spec fits two pairs of names and two numeric inputs at 360px without horizontal scrolling.

---

### Phase 2: Visual identity

**Stage:** Design
**Model:** fable
**Doctrine:** design-dna, archetypes, foundations, color, fonts, ai-tells
**Gate:** Full

**Goal:** Choose and lock the palette, type scale and shape values in DESIGN.md.

**Scope:**

- IN: base surface, ink, padel accent, foosball accent, status colours, medal colours, Inter type scale, outline, radius, shadow, spacing, motion, focus style, and one styled sample of the tournament detail page.
- OUT: component code; other pages.

**Constraints:**

- Taste signals, copied from the research doc:
  - Chunky and bright over arcade/retro, soft pastel or sports-TV parody.
  - Playful over sporty, over neutral-and-tidy, and over Brainstud house style.
  - Light over dark.
  - Two sport accents on a neutral base, rather than one identical look, padel as the default colour, or a header that changes colour per section.
  - Small touches (medals, light copy, a little motion) over styling alone and over illustrations.
- Dealer pins, confirmed by the user on 2026-12-23: `family=playful-geometric`, `discipline=ledger-grid`, `signature=hard-offset-shadow`, `chroma=vivid`. The hue is dealt.
- Two accents are a user decision and override the one-accent advice in the doctrine.
- Inter carries the character through heavy weights, size contrast and tabular numerals.
- Generate colours with `palette.mjs --scheme light`; a dark ramp does not apply.
- Order inside this phase: write the token block, render the sample from that block only, show both to the user, and lock after an explicit yes. A subagent cannot give that confirmation. This one sample is the only styled work allowed before the lock.
- Store the sample in `mocks/` and the dealer ledger in `.design-foundations/`.

**Edge cases:** a status colour or medal gold too close to an accent; ink text on a vivid fill below 4.5:1; focus ring that disappears against the ink outline.

**Produces:** DESIGN.md (locked)
**Depends on:** Phase 1 | **Unlocks:** Phases 3, 4, 5, 6, 7

**Done when:**

- [ ] DW-2.1: DESIGN.md locked (token block present and direction confirmed by the user).
- [ ] DW-2.2: All text/background pairs pass WCAG AA (≥4.5:1 body, ≥3:1 large), verified via `palette.mjs` or a computed ratio.
- [ ] DW-2.3: Outlines of inputs and buttons and the focus indicator reach ≥3:1 against adjacent colours, and focus differs from the resting outline by more than colour.
- [ ] DW-2.4: Semantic aliases, both accents, the functional colours (`--error/success/warning/info-*`), medal colours and the type scale `--text-xs` to `--text-4xl` are defined.
- [ ] DW-2.5: The three status tags stay distinguishable from both accents and from each other without relying on colour alone.
- [ ] DW-2.6: The styled sample renders at 360px and desktop width with no hard-coded colours outside the token block.

---

### Phase 3: Dutch copy

**Stage:** Design
**Model:** sonnet
**Doctrine:** content-design
**Gate:** Standard

**Goal:** Write the lighter headings and empty states, and clear error messages.

**Scope:**

- IN: a short voice note, page headings and intros, empty states, hints, client-side error text, button labels, page titles.
- OUT: the text of the two rules pages; messages for features that do not exist.

**Constraints:**

- Dutch, informal ("je"). Playful in headings and empty states, plain in errors and form labels.
- Existing accessible names stay, including `Baan … : … tegen …` and `Punten van …`.
- Header labels stay, so Phase 4 does not wait for this phase: Ranglijst, Toernooien, Ladder, Spelers, Nieuw toernooi, Wedstrijd registreren.
- Titles follow one pattern. Both rules pages have no title today, and the ladder pages each use their own.

**Edge cases:** an error message that comes from the server in its own wording; a joke that hides what the user should do next; singular and plural counts.

**Produces:** final copy in JOURNEY.md `## Page specs`
**Depends on:** Phases 1, 2 | **Unlocks:** Phases 5, 6

**Done when:**

- [ ] DW-3.1: Every page spec contains its final heading, page title, intro and empty state where the page has one.
- [ ] DW-3.2: Every empty state names the next step, and every error says what happened and how to fix it.
- [ ] DW-3.3: The copy uses one term per concept across both sections.
- [ ] DW-3.4: Every heading fits at 360px in the DESIGN.md type scale within two lines.

---

### Phase 4: Design system and header, in code

**Stage:** Design
**Model:** sonnet
**Doctrine:** design-systems, interaction, motion, usability, responsive
**Gate:** Full

**Goal:** Put the locked identity in code as tokens, an own PrimeReact theme and the shared header.

**Scope:**

- IN: token file, self-hosted Inter, theme for Button, InputText, InputNumber, Dropdown, MultiSelect, Calendar, DataTable and Tag including their overlays; header, page header, list card, avatar, link and MDX prose styles; removal of both Lara folders, the theme link, the toggle and the floating buttons.
- OUT: page-specific layouts.

**Constraints:**

- Move the two Inter files out of `public/themes/` before deleting it, and add the font's licence text.
- The section accent is set once in `Layout` and read through one token, not per page.
- `/players` and the header use the neutral base, also for the header's action button.
- Keep `aria-current` on navigation.
- Existing page CSS still reads Lara variables such as `--surface-card` and `--red-400`. Map these to the new tokens so pages keep working; Phase 7 removes the mapping.

**Edge cases:** overlay wider than a 360px screen; long names as chips in MultiSelect; disabled InputNumber buttons; loading buttons; keyboard focus inside overlays; sticky header covering a focused field; reduced motion.

**Produces:** token tiers, component specs in DESIGN.md, theme and shared layout in code
**Depends on:** Phases 1, 2 | **Unlocks:** Phases 5, 6

**Done when:**

- [ ] DW-4.1: Token coverage: global, semantic and component tiers resolve to DESIGN.md values, with no hard-coded colours in the theme or shared components.
- [ ] DW-4.2: Each of the eight PrimeReact components shows designed default, hover, focus, pressed and disabled states, plus loading and error where the component has them.
- [ ] DW-4.3: All of those states pass WCAG AA text contrast (disabled excepted) and ≥3:1 for outlines and focus.
- [ ] DW-4.4: The rendered header matches its page spec at 360px and desktop width in all three sections, and no floating buttons remain.
- [ ] DW-4.5: No rendered page loads the Lara theme or shows its purple.
- [ ] DW-4.6: Hover and press movement stops under `prefers-reduced-motion`.
- [ ] DW-4.7: On a phone every control is at least 44px high, including the step buttons of InputNumber and the options in overlays.
- [ ] DW-4.8: design-review-agent returns no Critical findings; Major findings are resolved or explicitly accepted.

---

### Phase 5: Padel and players pages, in code

**Stage:** Design
**Model:** sonnet
**Doctrine:** usability, responsive, interaction
**Gate:** Standard

**Goal:** Restyle the five padel pages and `/players` with the shared layer.

**Scope:**

- IN: `/`, `/tournaments`, `/tournaments/[id]`, `/tournaments/create`, `/rules`, `/players`; `MatchCard`, `StandingsTable`, `StatusTag`, `PlayerChip`; medals for the top three.
- OUT: foosball pages; changes to score, schedule or ranking rules.

**Constraints:**

- Score entry keeps its behaviour: the other side fills in by itself and the save button appears only after a change.
- Show medals only for players who have played, and follow the shared rank on a tie.
- Rank is always readable as a number next to the medal.
- `StandingsTable` serves both the ranking and the tournament page.

**Edge cases:** invalid score total; failed save; tied top three; a 32-point match; unplayed, partly played and finished tournaments; two long names per side at 360px; empty states.

**Produces:** six finished pages
**Depends on:** Phases 1, 2, 3, 4 | **Unlocks:** Phase 7

**Done when:**

- [ ] DW-5.1: All six pages render at 360px and desktop width in line with their page specs and final copy, without horizontal scrolling.
- [ ] DW-5.2: On a 360px screen, all controls on these pages are at least 44px high, and names, score and save fit in one match card.
- [ ] DW-5.3: Scores, ranks and points use tabular numerals and are the heaviest text in their row or card.
- [ ] DW-5.4: Empty, error, invalid, disabled and loading states render as designed and pass AA contrast.
- [ ] DW-5.5: Token coverage: these pages use only the shared tokens for colour, type, spacing, radius, outline and shadow.
- [ ] DW-5.6: `/players` shows the neutral base and the padel pages the padel accent.
- [ ] DW-5.7: The top three players who have played show a medal next to a readable rank number, and tied players share the same medal.
- [ ] DW-5.8: design-review-agent returns no Critical findings; Major findings are resolved or explicitly accepted.

---

### Phase 6: Foosball pages, in code

**Stage:** Design
**Model:** sonnet
**Doctrine:** usability, responsive, interaction
**Gate:** Standard

**Goal:** Restyle the four foosball pages with the same patterns in the foosball accent.

**Scope:**

- IN: `/ladder`, `/ladder/matches`, `/ladder/matches/create`, `/ladder/rules`; `Level`; the crown.
- OUT: padel pages; ladder rules and level logic.

**Constraints:**

- Reuse the padel page header, list, table and form patterns; only the accent differs.
- The ladder keeps its levels, one player on top and wider rows below.
- Level medal colours are hard-coded in `Level.module.css`, and the crown has a blurred shadow. Both move to tokens.
- On `/ladder/matches/create` the labels point at ids that do not exist, so they are not linked to their fields. Link them.

**Edge cases:** no challenger chosen yet (defender disabled); failed save; empty ladder and match list; a level with many players at 360px; calendar overlay on a phone; long names under an avatar.

**Produces:** four finished pages
**Depends on:** Phases 1, 2, 3, 4 | **Unlocks:** Phase 7

**Done when:**

- [ ] DW-6.1: All four pages render at 360px and desktop width in line with their page specs and final copy, without horizontal scrolling.
- [ ] DW-6.2: Every form field has a visible label that is also its accessible name, and controls are at least 44px high on a phone.
- [ ] DW-6.3: The winner of a match is recognisable without relying on colour alone.
- [ ] DW-6.4: Token coverage: no hard-coded colours remain in `Level` or the ladder pages, and the crown has no blur.
- [ ] DW-6.5: Empty, error and disabled states render as designed and pass AA contrast.
- [ ] DW-6.6: The crown marks only the player on level 1, and the level numbers stay readable.
- [ ] DW-6.7: design-review-agent returns no Critical findings; Major findings are resolved or explicitly accepted.

---

### Phase 7: Consistency pass

**Stage:** Design
**Model:** sonnet
**Doctrine:** checklists, usability, ai-tells
**Gate:** Standard

**Goal:** Make the ten pages read as one product and remove the last old styles.

**Scope:**

- IN: side-by-side comparison of all pages at 360px and desktop width, fixes for differences, removal of the Lara variable mapping and unused CSS, a keyboard walk through both create forms and score entry.
- OUT: new design decisions; those go back to DESIGN.md first.

**Edge cases:** the default 404 page; readability of a tournament page from a distance on a shared screen; browser zoom at 200%.

**Produces:** the finished restyle on `padel-ui`
**Depends on:** Phases 2, 5, 6 | **Unlocks:** none

**Done when:**

- [ ] DW-7.1: Screenshots of all ten pages at 360px and desktop width show the same header, page header, list, table and form patterns.
- [ ] DW-7.2: Token coverage: no Lara variables and no hard-coded colours, font sizes or radii remain in the styles.
- [ ] DW-7.3: All rendered text/background pairs pass WCAG AA, and outlines and focus reach ≥3:1.
- [ ] DW-7.4: Both create forms and score entry can be completed by keyboard, with visible focus on every step.
- [ ] DW-7.5: The rendered pages keep `aria-current` on the active link and the existing accessible names of match cards and score inputs.
- [ ] DW-7.6: On the tournament page at desktop width, names are at least `--text-base` and scores at least `--text-xl`, so a group can read them on a shared screen.
- [ ] DW-7.7: design-review-agent cross-pillar synthesis over all ten pages returns no Critical findings; Major findings are resolved or explicitly accepted.

---

## Verification plan

**Level:** rendered pages in the running app, at 360px and desktop width. `.verify/app.sh` starts the app on its own database. Its seed only adds players, so tournaments and ladder matches in each state have to be added there first.

| Check                                         | Phases        | Items                                               |
| --------------------------------------------- | ------------- | --------------------------------------------------- |
| Page specs and copy complete                  | 1, 3          | DW-1.1 to 1.4, DW-3.1 to 3.4                        |
| DESIGN.md locked by the user, values complete | 2             | DW-2.1, 2.4, 2.5, 2.6                               |
| Contrast of text, outlines and focus          | 2, 4, 5, 6, 7 | DW-2.2, 2.3, 4.3, 5.4, 6.5, 7.3                     |
| Token coverage                                | 4, 5, 6, 7    | DW-4.1, 4.5, 5.5, 6.4, 7.2                          |
| Component states and motion                   | 4             | DW-4.2, 4.6                                         |
| Pages match their specs on phone and desktop  | 4, 5, 6, 7    | DW-4.4, 5.1, 5.2, 5.3, 5.6, 6.1, 6.2, 6.3, 7.1, 7.6 |
| Touch height on a phone                       | 4, 5, 6       | DW-4.7, 5.2, 6.2                                    |
| Medals and crown                              | 5, 6          | DW-5.7, 6.6                                         |
| Keyboard use and accessible names             | 7             | DW-7.4, 7.5                                         |
| Independent review                            | 4, 5, 6, 7    | DW-4.8, 5.8, 6.7, 7.7                               |

**Dirty cases:**

- Phase 1: a page without a complete spec → no design work on that page.
- Phase 2: a colour pair below AA → the token is rejected, the target is not lowered.
- Phase 3: an empty state without a next step → copy is rewritten.
- Phase 4: DESIGN.md missing or not confirmed → stop, no theme is built.
- Phase 5: a score total that does not add up, and a save that fails → both are visible and explained at 360px.
- Phase 6: form opened without a challenger → the disabled defender field is recognisable and readable.
- Phase 7: a Lara variable still in use → the mapping stays until that use is gone.

## Assumptions

- The wordmark is plain text in heavy Inter, without a separate mark.
- "Spelregels" moves to the page header of each section.
- Colour is judged on the styled sample in Phase 2, not on the mock.

## Decision log

| Decision                                | By      | Reason                                                                    |
| --------------------------------------- | ------- | ------------------------------------------------------------------------- |
| Phone leads, rounds first on a phone    | User    | Decided on the mock; score entry started about 1,200px down               |
| Inter for all text                      | User    | Explicit instruction, replaces the separate display font                  |
| Seven phases with code included         | User    | Approved the breakdown; the deliverable is shipped code                   |
| Own PrimeReact theme file               | Planner | Only eight visual components are used                                     |
| Reuse the Inter files in the repository | Planner | Variable from weight 100 to 900, no font service needed                   |
| Four dealer pins for Phase 2            | User    | Confirmed with the plan; the grid layout suits an app of lists and tables |
| One styled sample before the lock       | Planner | The user needs to see colour on a real page to confirm DESIGN.md          |
| No `data-viz` phase                     | Planner | The app has tables but no charts                                          |

**Delegated on 2026-12-23:** while the Phase 2 options were ready for approval, the user asked to complete the build end to end and to make the choices for them. The orchestrator therefore confirms DESIGN.md on the user's behalf, and the build no longer pauses. Choices made this way:

- Colour set: Mint Sticker (mint for padel, pink for foosball). Lime looks like olive on screen; blue is closest to a stock theme.
- Phone standings: three columns with a second line. Banen and Rondes: step buttons side by side.
- No link that jumps to the current round, because the brief rules out new features.

## Execution log

### Phase 1: Page specs (Gate: Standard)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: PASS on the second attempt
- [x] Committed

Commit: 5feb7d5

Summary: JOURNEY.md holds the specs for the header, the shared patterns and all ten pages, with measured fits at 320 and 360px in Inter.

Accepted findings:

- Column sets of the ranked table: the reviewer read the phone table as valid for every width. Phase 3 clarifies the wording, the plural of the resting line and the Saldo example.
- Name widths in the standings depend on cell padding. Phase 2 sets the padding and Phase 5 checks the widths on the real page.

### Phase 2: Visual identity (Gate: Full)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: PASS
- [x] Committed

Commit: 279f161

Summary: DESIGN.md is locked as Mint Sticker: mint for padel, pink for foosball, thick ink outlines, one hard shadow on things you can press, Inter for all text; mocks/tournament-styled.html is the reference on pixels.

Findings carried over or accepted:

- Standings at 640 to 767px leave too little room for names. Decision: the compact phone columns apply up to 767px. Phase 3 updates JOURNEY.md and DESIGN.md; Phase 5 builds it.
- Phase 4: hover must not remove the fill of a winning score or stick after a tap; focus must not remove the bar of the current tab; set scroll padding under the fixed header; avatar initials at least `--text-xs`; the unsaved dot must not look like a medal; "Afgerond" must not weigh more than the other two tags.

### Phase 3: Dutch copy (Gate: Standard)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: NOT PASSED BY A REVIEWER: three reviews failed on ever smaller points; the orchestrator settled the last ones under the user's delegation and closed the phase
- [x] Committed

Commit: fb43b4c

Summary: JOURNEY.md holds the final Dutch copy per page, shared texts, terms and error messages; one breakpoint at 768px for table, block order, match card and forms.

Findings carried over or accepted:

- Last points settled by the orchestrator: the empty ranking text also fits a tournament without scores; the ladder date field gets the format `dd-mm-yy`, because typing a date never worked with `dd MM yy`, and a message for a refused date; small wording fixes.
- Phase 5: at exactly 768px the ranking leaves about 90px for a name; check on the real page.
- Existing bug outside this plan: on a new ladder everyone is on level 10 and a win swaps two equal levels, so nobody moves up (`createLadderMatch`).

### Phase 4: Design system and header, in code (Gate: Full)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: 7 of 8 items passed; the FAIL on DW-4.2 was refuted by a measurement on the real pages (see below)
- [x] Committed

Commit: f5f8f9b

Summary: Tokens, self-hosted Inter, an own PrimeReact theme, the shared header, PageHeader, CardList, ErrorMessage, Prose, StatusTag, avatars and icons are in code; Lara, dark mode and the floating buttons are gone.

Findings carried over or accepted:

- The reviewer reported that pink and neutral primary buttons do not move on hover. A real pointer on `/ladder/matches/create` and `/players` shows the designed 1px lift and the 4px press, so this was a probe error.
- Contrast measured in the browser: lowest text 5.46:1, lowest control outline 3.49:1. No focused control ends up under the fixed header.
- Phase 7: the default 404 page shows the `h2` dot loose next to its text.
- The Lara variable mapping in `globals.css` stays until Phase 7.

### Phase 5: Padel and players pages, in code (Gate: Standard)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: PASS on the first attempt, no Critical or Major findings
- [x] Committed

Commit: 02ab4e1

Summary: The six padel and players pages use the shared layer, with match cards, medals, empty states and Dutch messages; the foosball pages still have their old layout.

Findings carried over or accepted:

- Fixed after the review: Escape closes the player list, focus returns to "Opslaan" after a failed save, weight 600 has a token, and two paddings use tokens.
- Accepted: the open player list can cover the lower chips. Moving it while someone ticks players would make them miss.
- Accepted: the remove icon in a chip has no keyboard focus (PrimeReact). Unticking the player in the list does the same.

### Phase 6: Foosball pages, in code (Gate: Standard)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: PASS on the first attempt, no Critical or Major findings
- [x] Committed

Commit: 7453b65

Summary: All ten pages now use the shared layer; the ladder form checks its fields with Dutch messages and never guesses a date.

Findings carried over or accepted:

- Fixed after the review: "Annuleren" is off while saving (both forms), every empty points field is marked, the gap between ladder levels is wider than inside a level, and DESIGN.md names the level badges as a use of the medal colours.
- Changed after the build: the group names on the match form are for screen readers only, because the first label says the same.
- Accepted: on a low screen the calendar can cover its own field. Placing it inside the field made a phone page scroll sideways. The calendar shows the chosen date itself.
- Accepted: a points value above 10 becomes 10 in the field, as before the restyle.

### Phase 7: Consistency pass (Gate: Standard)

- [x] BUILD: discovery, design and production complete
- [x] REVIEW: FAIL -> FAIL -> PASS (3 attempts)
- [x] Committed

Commit: 5a99805

Summary: The ten pages read as one product without old theme styles, and both forms and score entry work by keyboard; the restyle is finished on padel-ui.

Findings carried over or accepted:

- Built by the orchestrator instead of a build agent, because the work was cleanup and measuring. The review was independent.
- Fixed after the reviews: "Rust:" names are 16px on desktop, the player checkboxes have a name and report the right state, focus stays useful after saving, and the 404 text is aligned.
- Accepted: arrow keys and Enter do not work inside the open player list (Tab and Space do); the search box in a ladder dropdown needs a click (arrow keys choose without it).
- Accepted: names of 35 characters or more can be cut in the ranking.
- Accepted: "Toernooi starten" stays grey without a reason when only the name is missing.
