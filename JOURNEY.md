# JOURNEY: Brainstud Padel

The structure of the app: who uses it, how it is organised and what each page contains. Colour, type, shape and the other visual values are set in DESIGN.md (locked on 2026-12-23). Interface text in this file is today's Dutch text, or a draft marked "concept". Final copy comes later.

There is no user research. Everything about users and their behaviour is an **assumption** based on the research doc (`.design-foundations/research/2026-12-23-padel-ui-restyle.md`), unless it says it is a user decision.

## Job

Job stories (assumptions):

- **At the court.** When a round has ended, I want to enter the score quickly on my phone, so we can start the next round.
- **At the court.** When I am waiting, I want to see who plays next and who rests, so I know where to stand.
- **At the office.** When I think about last week's games, I want to check the ranking or the ladder, so I know where I stand.
- **At the office.** When I have played a ladder match, I want to register it, so the ladder moves.

The job is practical (keep score) and social (playful competition between colleagues).

## IA

One app with two sport sections and one shared page. The structure is flat: four links in the header, at most two levels below them.

```
Brainstud Padel
├── Ranglijst            /                        padel
│   (Spelregels          /rules                   padel)
├── Toernooien           /tournaments             padel
│   ├── Tournament       /tournaments/[id]        padel
│   └── Nieuw toernooi   /tournaments/create      padel
├── Ladder               /ladder                  foosball
│   ├── Matches          /ladder/matches          foosball
│   │   └── Register     /ladder/matches/create   foosball
│   └── Spelregels       /ladder/rules            foosball
└── Spelers              /players                 neutral
```

| Route                    | Section  | Active header link | Header action         | Pattern                      | Page links in the page header       |
| ------------------------ | -------- | ------------------ | --------------------- | ---------------------------- | ----------------------------------- |
| `/`                      | padel    | Ranglijst          | Nieuw toernooi        | ranked table                 | Bekijk de toernooien, Spelregels    |
| `/tournaments`           | padel    | Toernooien         | Nieuw toernooi        | card list                    | Spelregels                          |
| `/tournaments/[id]`      | padel    | Toernooien         | Nieuw toernooi        | ranked table and match cards | Spelregels                          |
| `/tournaments/create`    | padel    | Toernooien         | Nieuw toernooi        | none (form)                  | Spelregels                          |
| `/rules`                 | padel    | none               | Nieuw toernooi        | none (text)                  | none                                |
| `/players`               | neutral  | Spelers            | Nieuw toernooi        | card list                    | none                                |
| `/ladder`                | foosball | Ladder             | Wedstrijd registreren | ladder levels (exception)    | Gespeelde wedstrijden, Spelregels   |
| `/ladder/matches`        | foosball | Ladder             | Wedstrijd registreren | card list                    | Spelregels                          |
| `/ladder/matches/create` | foosball | Ladder             | Wedstrijd registreren | none (form)                  | Spelregels                          |
| `/ladder/rules`          | foosball | Ladder             | Wedstrijd registreren | none (text)                  | none                                |
| 404                      | neutral  | none               | Nieuw toernooi        | none                         | none (the default page has no slot) |

## Shared rules

### Widths

| Name    | Width        | What changes                                                                                                        |
| ------- | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| Phone   | below 640px  | Match cards stack per side, tables use the phone columns, rounds before standings, two-row header that scrolls away |
| Between | 640 to 767px | Desktop match cards, tables and standings order; the header keeps two rows and still scrolls away                   |
| Desktop | 768px and up | One-row header that stays fixed                                                                                     |

The phone leads (user decision). Content is at most 768px wide including 16px side padding. No page scrolls sideways at 320px.

### Fit assumptions

All fit claims in this file depend on **Inter**, the variable font already in the repository (`Inter-roman.var.woff2`, weights 100 to 900), at the sizes stated here, with 3px outlines and 16px side padding. Another font or larger sizes need a new measurement.

### Names

One rule for every player and tournament name: card lists, chips (including the multiselect chips and dropdown options), match cards, the "Rust:" line, ladder rows, tables and headings.

- `overflow-wrap: anywhere` and `min-width: 0`, so a long word without spaces breaks and never widens the page. Grid tracks that hold names use `minmax(0, 1fr)`.
- Never `white-space: nowrap` on a name.
- Names show in full everywhere except the ranked table, which stops at two lines with an ellipsis.
- **`PlayerChip` changes:** today it uses `nowrap` with an ellipsis. Remove both. The two-line limit belongs to `StandingsTable`, not to the chip.

### Order on screen is order in the code

Reading and focus order follow what is on screen at every width. Do **not** reorder with CSS `order` or `grid-area` where it moves something focusable. When the order differs by width, render the block in both places and hide one with `display: none`. Only do this for blocks without their own state: the standings table and the header action button. Never render a match card twice.

### Targets

Every button, input, standalone link and overlay option is at least 44px high **at every width**. Links inside running text (rules pages) are the only exception.

| Control                             | Size                                                                                                                                                                                                                        |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header tabs                         | 48px high below 768px, 60px from 768px                                                                                                                                                                                      |
| Header button, app name, page links | 44px high                                                                                                                                                                                                                   |
| Score inputs                        | 64 by 48px                                                                                                                                                                                                                  |
| Banen, Rondes, ladder scores        | Step buttons "−" and "+" each 44px wide and as high as the input (48px), left and right of it (`buttonLayout="horizontal"`), never stacked half-height buttons. Ladder score fields have no step buttons today and get none |
| Multiselect chip                    | At least 44px high; its remove button is 44 by 44px                                                                                                                                                                         |
| Dropdown and multiselect options    | At least 44px high; long names wrap                                                                                                                                                                                         |
| Calendar days and arrows            | At least 44px high and wide; on a phone the panel is the screen width minus 8px with no space between cells (312 / 7 = 44.5px at 320px)                                                                                     |

### Shared header

Neutral on every page. It holds, in this code order:

1. **App name** "Brainstud Padel", a link to `/`. Plain text, heavy weight, never wraps.
2. **Action button**: "Wedstrijd registreren" (to `/ladder/matches/create`) under `/ladder`, otherwise "Nieuw toernooi" (to `/tournaments/create`).
3. **Navigation** (`nav`, name "Hoofdmenu"): Ranglijst, Toernooien, Ladder, Spelers. The current link has `aria-current="page"` and a bar under it, so colour is not the only signal. Each label stays on one line.

The action goes to a page, so it is a link styled as a button.

**At 360px** (two rows, 107px high, scrolls away with the page; the same up to 767px):

```
| Brainstud Padel            [ Nieuw toernooi ] |   row 1, 44px targets
| Ranglijst  Toernooien  Ladder  Spelers        |   row 2, tabs 48px
```

**At desktop width** (768px and up, one row, 63px high, stays fixed):

```
| Brainstud Padel     Ranglijst Toernooien Ladder Spelers     [ Nieuw toernooi ] |
```

- Desktop order is name, tabs, button. Render the button before the `nav` for phone and after it for desktop, and hide one (see "Order on screen").
- **Tab row below 768px:** the row spans the screen with 4px side padding. Each tab is `flex: 1 1 auto` (its own text width plus an equal share of the rest), with `padding: 0 4px`, 14px text, weight 600, and weight 800 for the current tab. "Toernooien" in weight 800 is 79px wide; its tab is 98px at 320px and 108px at 360px, on one line.
- **Tabs from 768px:** content width, `padding: 0 12px`, 16px text, 60px high, centred between name and button. The row is 60px high so the shadow of the button stays clear of the header line (see DESIGN.md, "Depth").
- Set `scroll-padding-top` to the header height plus 16px on desktop, so a focused field is not hidden behind it.
- Below 360px the label "Wedstrijd registreren" wraps to two lines inside the button.
- Sizes from the fit check, measured again on the styled sample: app name 18px at weight 900, button text 14px at weight 700, tab text 14px with weight 800 for the current tab, button side padding 12px, 16px page padding around the first row. Larger values need a new check at 320 and 360px.
- The theme toggle and both floating buttons are removed.

### Page header

Under the shared header, left-aligned, on every page. In code order:

1. `h1`, one per page. It follows the name rule, so a long name cannot push the page wider.
2. Intro or meta line, where the page has one.
3. Page links, each a 44px target with an underline: the section link if any, then **Spelregels** (`/rules` on padel pages, `/ladder/rules` on foosball pages).

**At 360px** everything stacks:

```
Vrijdagmiddag Americano                  h1
[Bezig] 18 december 2026 · 9 spelers …   tag and meta
Spelregels                               page links, side by side, may wrap
```

**At desktop width** the title and meta form a left column and the page links sit at its right, top-aligned:

```
Vrijdagmiddag Americano                                          Spelregels
[Bezig] 18 december 2026 · 9 spelers · wedstrijden tot 24 punten · 1 van 18 gespeeld
```

The code order is the same at every width: `h1`, meta, links.

`/players` and the rules pages have no Spelregels link (a rules page would link to itself).

### Card list

One list pattern for tournaments, players and ladder matches.

- A `ul`; each item is one card with the same outline, radius and padding.
- One column. `/players` uses two or more columns from 640px.
- A card that is a link is one target as a whole and shows a chevron at the right. A card that is not a link has no chevron.
- Names follow the name rule: in full, no ellipsis.

### Ranked table

One table pattern (`StandingsTable`) for the ranking and a tournament.

- Rank is always a readable number. A medal sits next to the number for ranks 1 to 3, **only for players with at least one played match**. Tied players share rank and medal, so there can be more than three medals. The medal has a text alternative or is decorative next to the number.
- Points are the heaviest text in the row. All numbers use tabular figures.
- Names take at most two lines, then an ellipsis; long words break inside those lines. With a 40-character name without spaces this cuts only at 640px, where all columns leave the name about 140px.

**At 640px and up:** all columns: #, Speler (with avatar), Toernooien (ranking only), Gespeeld, Gewonnen, Saldo, Gemiddeld, Punten.

**Below 640px:** three columns: #, Speler, Punten. No avatar. A second line under the name holds the counts, so the name gets 212px at 360px (172px at 320px), with the cell padding and column widths from DESIGN.md.

| Column     | Ranking `/`           | Tournament page       | Why                                                                                                                          |
| ---------- | --------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Gespeeld   | adapted (second line) | adapted (second line) | Gives the points their context; as a column it squeezes the name                                                             |
| Gewonnen   | adapted (second line) | adapted (second line) | First tie-breaker, so it explains the order                                                                                  |
| Gemiddeld  | adapted (second line) | hidden                | The rules page offers it for comparing people who miss tournaments; inside one tournament everyone rests about equally often |
| Saldo      | hidden                | adapted (second line) | Second tie-breaker: it decides places inside one tournament; over all tournaments ties that far are rare (assumption)        |
| Toernooien | hidden                | not shown             | Gespeeld already shows how active a player is                                                                                |

Example second line: `1 gespeeld · 1 gewonnen · saldo +6`. It may wrap to two lines. It wraps between items, never inside one, and no line starts or ends with a dot.

### Status tag

"Gepland", "Bezig" or "Afgerond". It is a label, not a control:

- word plus a small icon of a different shape per status, so colour is not needed;
- flat: no control outline, no shadow, no hover, not focusable;
- on the line with meta text, never in a row with links or buttons.

### Match card

One `form` per match, named "Baan … : … tegen …" (keep the existing accessible name). Inputs keep the names "Punten van …".

Code order: court and save state, side A names, score A, side B names, score B, hint, button, error.

**At 360px** (user decision: each pair on its own row, score to the right):

```
| Baan 2                        ● Niet opgeslagen |
| (o) Femke de Jong                        [ 11 ] |
| (o) Lars Mulder                                 |
|                                                 |
| (o) Noor Hendriks                        [ 13 ] |
| (o) Bram Dekker                                 |
| [                  Opslaan                    ] |
```

- Width budget at 360px: 360 − 32 page padding = 328px card; minus 6 outline and 24 card padding (12 per side) = 298px inside. The score column takes 64 plus a 12px gap, leaving 222px; minus the 25px avatar and its 8px gap, the name text gets **189px** (149px at 320px).
- The 3px outline and 12px padding are the values for the new card; today's card has 1px and 16px.
- Names follow the name rule: always in full, never cut off.
- The button is full width.

**At 640px and up:** one row, `names A | score A – score B | names B`, side B right-aligned, button at the right.

**Save state.** Text plus icon, next to the court number, announced politely (`aria-live="polite"`):

| State                | Label                                             | Button                                      |
| -------------------- | ------------------------------------------------- | ------------------------------------------- |
| No score stored      | Nog geen uitslag                                  | none                                        |
| Stored score         | Opgeslagen                                        | none                                        |
| Typed, not saved     | Niet opgeslagen                                   | Opslaan                                     |
| Both cleared         | Niet opgeslagen                                   | Score wissen                                |
| Wrong total          | Niet opgeslagen                                   | Opslaan, disabled, hint "Samen 24 punten"   |
| Saving               | Niet opgeslagen                                   | loading                                     |
| Saved, page updating | Opgeslagen (or "Nog geen uitslag" after clearing) | none                                        |
| Save failed          | Niet opgeslagen                                   | enabled again, error below (`role="alert"`) |

(All state labels are concept copy.)

- Score entry behaviour stays: typing one score fills in the other, and the button appears only after a change.
- Inputs stay editable after saving; typing a new score is how you correct one. No separate edit button.
- **Saved, page updating:** between a successful save and the reloaded data the card keeps the submitted values as its stored score. So the label and winner are right at once and the button does not come back. Today `saving` turns off before the new data arrives, which shows the button again; fix that.
- **Focus after saving:** the card's `form` gets `tabIndex={-1}`, so script can focus it without adding a tab stop. When the save succeeds and focus was on the button (or has dropped to the page), move focus to the card, with a visible focus ring. If focus is elsewhere (for example Enter in an input, or the user has moved on), leave it.
- The winner is shown only from the stored score, not by colour alone: both names of the winning pair are heavier and each name has its own "winner" icon (text alternative "Winnaar"). One icon for a pair would read as one winner.

### Forms

- Visible label above each field, linked to it, and equal to its accessible name.
- One column on a phone. Primary button last, "Annuleren" before it.
- Errors appear above the buttons with `role="alert"`; typed values are kept.
- While saving, the primary button shows loading and cannot be pressed again.
- Overlays (dropdown, multiselect, calendar) fit a 360px screen.

### Loading, errors and navigation

- Pages are rendered on the server. There is no page skeleton; the previous page stays until the next one is ready.
- If the database fails, Next.js shows its own error page. No custom page.
- Without a connection, saving shows the browser's English message (for example "Failed to fetch"). Replace it with one Dutch message that says the score is not saved and to try again.
- Data does not refresh by itself. A shared screen or second phone needs a reload to see new scores.

## Flows

### Enter a score between rounds (padel, phone)

```
Open the app → Toernooien → tap the tournament (newest first)
  → the current round is marked "Nu"; scroll to it
  → type one score (the other fills in) → Opslaan
    ◇ saved?  yes → "Opgeslagen", standings follow → next court
              no  → error on the card, values kept → Opslaan again
    ◇ wrong score later? → type the right one → Opslaan
```

On a phone the same page stays open between rounds (assumption).

### Look up who plays next (padel, phone or shared screen)

```
Open the tournament (reload if it was already open)
  → scroll to the first round marked "Nu"
  → find your name on a court card, or in the "Rust:" line
  → after this round: the next round heading is directly below
```

Known limit: all rounds are listed in order, so later rounds need more scrolling. With 9 players on 2 courts there are 9 rounds; on a phone round 5 starts roughly 2400px down and the standings roughly 5000px down (estimate).

## Page specs

### `/` Ranking

**Section:** padel

**Pattern:** ranked table

**Purpose:** Show who leads over all tournaments.

**Entry points:** App name, "Ranglijst" in the header, opening the app.

**Content blocks (in order):**

1. Page header: `h1` "Ranglijst", intro "De punten van alle toernooien bij elkaar.", page links "Bekijk de toernooien" and "Spelregels".
2. Ranked table with everyone who played at least one match.

**States:**

- Default: ranked rows, medals for ranks 1 to 3.
- Empty: "Nog geen wedstrijden gespeeld. Start een toernooi om de ranglijst te vullen." inside the table area.
- Loading and error: see the shared rules.
- Success: not applicable.

**Primary action:** none on the page; "Nieuw toernooi" in the header.

**Exit:** `/tournaments`, `/rules`, header.

### `/tournaments` Tournament list

**Section:** padel

**Pattern:** card list (linked cards)

**Purpose:** Find a tournament and open it.

**Entry points:** "Toernooien" in the header, the link on the ranking, "Annuleren" on the create form.

**Content blocks (in order):**

1. Page header: `h1` "Toernooien", page link "Spelregels".
2. Card list, newest first. Each card: name; status tag and date; "9 spelers · 1 van 18 wedstrijden gespeeld"; chevron.

**States:**

- Default: list.
- Empty: "Er is nog geen toernooi." with the link "Start het eerste toernooi" as a 44px target.
- Long name: wraps inside the card.
- Loading and error: see the shared rules.

**Primary action:** tap a tournament → `/tournaments/[id]`.

**Exit:** a tournament, `/tournaments/create`, `/rules`.

### `/tournaments/[id]` Tournament

**Section:** padel

**Pattern:** ranked table and match cards

**Purpose:** Enter scores, see who plays where and follow the standings.

**Entry points:** A card in the tournament list; after creating a tournament.

**Content blocks (in order), phone:**

1. Page header: `h1` tournament name; status tag and "date · 9 spelers · wedstrijden tot 24 punten · 1 van 18 gespeeld"; page link "Spelregels".
2. `h2` "Rondes". All rounds, expanded, in order. Per round: `h3` "Ronde 1", a match card per court, then "Rust: …" when players rest.
3. `h2` "Stand" with the ranked table.

**Content blocks (in order), 640px and up:** header, "Stand", "Rondes" (user decision: standings on top on desktop).

The phone order applies in every tournament state (user decision). Render the standings block twice with different heading ids and hide one.

**States:**

- Planned (no score): every card "Nog geen uitslag". Standings list all players at rank 1 with 0 points; no medals.
- Bezig: the first round with a match without a score is marked "Nu" (concept) next to its heading, in text.
- Afgerond: no "Nu" mark; medals on the top three.
- Odd numbers: "Rust:" lists every resting name and wraps.
- Match card states: see "Match card".
- Unsaved input on one card survives saving another.
- Not found (unknown id): the 404 page.

**Primary action:** "Opslaan" on a match card.

**Exit:** stays on the page; header; `/rules`.

### `/tournaments/create` New tournament

**Section:** padel

**Pattern:** none (form)

**Purpose:** Set up an Americano and make its schedule.

**Entry points:** "Nieuw toernooi" in the header, "Start het eerste toernooi" on the empty list.

**Content blocks (in order):**

1. Page header: `h1` "Nieuw toernooi", intro about the Americano format, page link "Spelregels".
2. Naam (text).
3. Spelers (multiselect with chips, search from 9 players), help line with the count, courts and how many rest.
4. Banen, Rondes (number with step buttons), Punten per wedstrijd (choice of 16, 21, 24, 32). Three columns from 640px, one on a phone.
5. Error.
6. "Annuleren", "Toernooi starten".

**States:**

- Fewer than four players in the app: no form; "Een toernooi heeft minimaal 4 spelers nodig." with the link "Voeg eerst spelers toe".
- Fewer than four chosen: help "2 van minimaal 4 spelers gekozen."; submit disabled.
- No name: submit disabled; the field is marked required.
- One court possible: Banen disabled.
- Resting: help "9 spelers op 2 banen: elke ronde rust 1 speler." or "…: iedereen speelt elke ronde."
- Long names: chips wrap inside the field, and a single long name wraps inside its chip.
- Saving: submit loading.
- Error: server message above the buttons.
- Success: go to the new tournament.

**Primary action:** "Toernooi starten" → `/tournaments/[id]`.

**Exit:** the new tournament; "Annuleren" → `/tournaments`; "Voeg eerst spelers toe" → `/players`.

### `/rules` Padel rules

**Section:** padel

**Pattern:** none (text)

**Purpose:** Explain how an Americano works.

**Entry points:** "Spelregels" on padel pages.

**Content blocks (in order):**

1. `h1` "Padel Americano" (from the MDX file) as the page header, without page links.
2. The MDX text, unchanged, at a readable line length.

**States:**

- Default only. The text is static: no empty, loading or error state.

**Primary action:** none on the page (reading); header as usual.

**Exit:** header; browser back; the external link to Wikipedia (opens a new tab).

### `/players` Players

**Section:** neutral

**Pattern:** card list (cards without link)

**Purpose:** See who takes part and add a colleague.

**Entry points:** "Spelers" in the header, "Voeg eerst spelers toe" on the create form, the empty ladder.

**Content blocks (in order):**

1. Page header: `h1` "Spelers". No rules link.
2. Form: label "Nieuwe speler", input (placeholder "Naam") with "Toevoegen" beside it, error below.
3. Card list, by name. Each card: avatar and full name.

**States:**

- Default: list.
- Empty: "Er zijn nog geen spelers. Voeg de eerste toe."
- Empty input: button disabled.
- Saving: button loading.
- Error: message linked to the field (for example "Er is al een speler met deze naam."); the field is marked invalid.
- Success: input cleared, the player appears in its place by name.

**Primary action:** "Toevoegen".

**Exit:** header. "Nieuw toernooi" stays in neutral styling.

### `/ladder` Foosball ladder

**Section:** foosball

**Pattern:** ladder levels. This is the one exception to the list and table patterns: the pyramid is the content.

**Purpose:** Show where everyone stands and so who you can challenge.

**Entry points:** "Ladder" in the header; after registering a match; "Annuleren" on the match form.

**Content blocks (in order):**

1. Page header: `h1` "Ladder" (left-aligned), intro "De laddercompetitie tafelvoetbal.", page links "Gespeelde wedstrijden" and "Spelregels".
2. Levels 1 to 10, top to bottom; empty levels are skipped. Each level is a centred, wrapping row of players: avatar, level number, full name. Level 1 is larger and has the crown.

Each player is a column of fixed width: **96px** for levels 2 to 10 with a **75px** avatar, **128px** for level 1 with a **100px** avatar. The name sits under the avatar, centred, at 16px, and follows the name rule. Columns are 8px apart, rows 16px.

So a row holds **3 players at 360px** (3 × 96 + 16 = 304 of 328px) and **2 at 320px** (needs 304 of 288px for three), 5 at 640px and 7 from 768px.

**States:**

- Default: levels.
- Empty (no players; today the page is blank): "Er staat nog niemand op de ladder." with the link "Voeg spelers toe" to `/players` (concept).
- Everyone on level 10 (new ladder): one wide row, no crown.
- Loading and error: see the shared rules.

**Primary action:** none on the page; "Wedstrijd registreren" in the header.

**Exit:** `/ladder/matches`, `/ladder/rules`, register a match.

### `/ladder/matches` Played matches

**Section:** foosball

**Pattern:** card list (cards without link). Replaces the table with the hidden header.

**Purpose:** Look back at played ladder matches.

**Entry points:** "Gespeelde wedstrijden" on the ladder.

**Content blocks (in order):**

1. Page header: `h1` "Gespeelde wedstrijden" (replaces the table header), page link "Spelregels".
2. Card list, newest first. Each card: date and time; challenger row (avatar, name, score); defender row (avatar, name, score). The winner has a winner icon (text alternative "Winnaar") and a heavier name and score.

**States:**

- Default: list.
- Empty: "Nog geen wedstrijden gespeeld" with the link "Wedstrijd registreren" (concept).
- Long names: wrap; the score stays at the right.
- Loading and error: see the shared rules.

**Primary action:** none on the page; "Wedstrijd registreren" in the header.

**Exit:** header ("Ladder" goes back), `/ladder/rules`.

### `/ladder/matches/create` Register a match

**Section:** foosball

**Pattern:** none (form)

**Purpose:** Record a ladder result so the ladder updates.

**Entry points:** "Wedstrijd registreren" in the header, the empty match list.

**Content blocks (in order):**

1. Page header: `h1` "Wedstrijd registreren" (new), page link "Spelregels".
2. Group "Uitdager": Uitdager (dropdown, search from 6), Score (0 to 10).
3. Group "Uitgedaagde": Uitgedaagde (dropdown), Score (0 to 10).
4. Gespeeld op (date and time, now by default, not in the future).
5. Error.
6. "Annuleren", "Opslaan".

Two columns from 768px (groups side by side), one on a phone. Each label is linked to its field (today it is not). Each group has its accessible name, so the two "Score" fields can be told apart.

**States:**

- No challenger: Uitgedaagde disabled, with the hint "Kies eerst een uitdager" (concept).
- Challenger with nobody to challenge (for example the player on level 1): the open list says so in Dutch (concept: "Er is niemand om uit te dagen"); today it shows PrimeReact's English default.
- Fewer than two players in the app: the form shows; the dropdowns have nothing to choose. Add the link "Voeg eerst spelers toe" above the form (concept).
- Saving: "Opslaan" loading, not pressable (today it can be pressed twice).
- Error: server message above the buttons, values kept (for example "Een wedstrijd is klaar als één speler 10 punten heeft.").
- Success: go to `/ladder`, which shows the new positions.

**Primary action:** "Opslaan" → `/ladder`.

**Exit:** `/ladder` (saved or "Annuleren").

### `/ladder/rules` Ladder rules

**Section:** foosball

**Pattern:** none (text)

**Purpose:** Explain how the ladder competition works.

**Entry points:** "Spelregels" on foosball pages.

**Content blocks (in order):**

1. `h1` "De laddercompetitie" (from the MDX file) as the page header, without page links.
2. The MDX text, unchanged.

**States:**

- Default only. The text is static.

**Primary action:** none on the page (reading); header as usual.

**Exit:** header ("Ladder" goes back); the external link to Wikipedia.

### 404 (not one of the ten pages)

The default Next.js 404 page stays, under the shared header with "Nieuw toernooi" in neutral styling and no rules link. Its text is English. No custom page is added.

It prints its own inline `<style>` with `body{color:#000;background:#fff}` and, for dark mode, `body{color:#fff;background:#000}`. That style comes after the global stylesheet, so a plain `body` rule there loses. Override it in `globals.css` with the more specific selector `html body { color: …; background: … }` (the ink and base tokens), which wins in both colour schemes. Also set `html .next-error-h1` to the ink colour for its divider line. No `!important` needed.
