# JOURNEY: Blaco

The structure of the app: who uses it, how it is organised and what each page contains. Colour, type, shape and the other visual values are set in DESIGN.md, which is locked. All Dutch interface text in this file is final. A word in braces, such as `{points}`, is filled in by the app; the examples show real values.

There is no user research. Everything about users and their behaviour is an **assumption** based on the research doc (`.design-foundations/research/2026-12-23-padel-ui-restyle.md`), unless it says it is a user decision.

## Job

Job stories (assumptions):

- **At the court.** When a round has ended, I want to enter the score quickly on my phone, so we can start the next round.
- **At the court.** When I am waiting, I want to see who plays next and who rests, so I know where to stand.
- **At the office.** When I think about last week's games, I want to check the ranking or the ladder, so I know where I stand.
- **At the office.** When I have played a ladder match, I want to register it, so the ladder moves.

The job is practical (keep score) and social (playful competition between colleagues).

## IA

One app for two formats, tournaments and a ladder, with a shared list of players. The app names no sport: both formats work for any sport or game. Every tab has its own page colour, which says which page you are on, not which format (see DESIGN.md). The structure is flat: four links in the header, at most two levels below them.

```
Blaco
├── Ranglijst            /                        mint
│   (Spelregels          /rules                   blue)
├── Toernooien           /tournaments             blue
│   ├── Tournament       /tournaments/[id]        blue
│   └── Nieuw toernooi   /tournaments/create      blue
├── Ladder               /ladder                  pink
│   ├── Matches          /ladder/matches          pink
│   │   └── Register     /ladder/matches/create   pink
│   ├── Spelregels       /ladder/rules            pink
│   └── Instellingen     /ladder/settings         pink
└── Spelers              /players                 yellow
```

| Route                    | Page colour | Active header link | Header action         | Pattern                      | Page links in the page header                   |
| ------------------------ | ----------- | ------------------ | --------------------- | ---------------------------- | ----------------------------------------------- |
| `/`                      | mint        | Ranglijst          | Nieuw toernooi        | ranked table                 | Bekijk de toernooien, Spelregels                |
| `/tournaments`           | blue        | Toernooien         | Nieuw toernooi        | card list                    | Spelregels                                      |
| `/tournaments/[id]`      | blue        | Toernooien         | Nieuw toernooi        | ranked table and match cards | Spelregels                                      |
| `/tournaments/create`    | blue        | Toernooien         | Nieuw toernooi        | none (form)                  | Spelregels                                      |
| `/rules`                 | blue        | none               | Nieuw toernooi        | none (text)                  | none                                            |
| `/players`               | yellow      | Spelers            | Nieuw toernooi        | card list                    | none                                            |
| `/ladder`                | pink        | Ladder             | Wedstrijd registreren | ladder levels (exception)    | Gespeelde wedstrijden, Spelregels, Instellingen |
| `/ladder/matches`        | pink        | Ladder             | Wedstrijd registreren | card list                    | Spelregels                                      |
| `/ladder/matches/create` | pink        | Ladder             | Wedstrijd registreren | none (form)                  | Spelregels                                      |
| `/ladder/rules`          | pink        | Ladder             | Wedstrijd registreren | none (text)                  | none                                            |
| `/ladder/settings`       | pink        | Ladder             | Wedstrijd registreren | none (form)                  | Spelregels                                      |
| 404                      | neutral     | none               | Nieuw toernooi        | none                         | none (the default page has no slot)             |

## Shared rules

### Widths

| Name    | Width        | What changes                                                                                                                               |
| ------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Phone   | below 768px  | Match cards stack per side, tables use the compact columns, rounds before standings, two-row header that scrolls away, forms in one column |
| Desktop | 768px and up | One-row match cards, all table columns, standings before rounds, one-row header that stays fixed, forms in columns                         |

There is one breakpoint, at 768px. Everything switches there.

The phone leads (user decision). Content is at most 768px wide including 16px side padding. No page scrolls sideways at 320px.

### Voice

The app talks like a colleague at the court: Dutch, "je", short, and words you would say out loud.

- **Intros and empty states** may be playful. At most one joke per page, never one that hides the next step. No puns that need explaining, no emoji, no row of exclamation marks.
- **Headings** say what the page is. Header links point to them.
- **Errors, labels and buttons** are plain. An error says what happened and what to do. No "oeps", no blame, no exclamation mark.
- **Empty states** name the next step.

### Terms

One word per concept, in both formats. No text names a sport.

| Concept                                                         | Word                                                | Not                               |
| --------------------------------------------------------------- | --------------------------------------------------- | --------------------------------- |
| An event with a schedule                                        | toernooi                                            |                                   |
| The tournament with new partners each round, when explaining it | Americano, wisselende partners                      |                                   |
| Two players who stay together for a whole tournament            | team, vaste teams                                   | koppel, duo                       |
| One game between two sides                                      | wedstrijd                                           | match, potje                      |
| The result of one match, both numbers                           | uitslag                                             | score                             |
| What one side or player gets                                    | punten                                              | score, doelpunten                 |
| Order within one tournament                                     | stand                                               |                                   |
| Order over all tournaments                                      | ranglijst                                           |                                   |
| The order of the ladder competition                             | ladder                                              |                                   |
| One row of the ladder                                           | trede                                               | level, niveau                     |
| Someone who takes part                                          | speler                                              | deelnemer                         |
| Part of a tournament                                            | ronde, baan                                         |                                   |
| How a tournament match is scored                                | telling: punten verdelen, eerste tot, vrije uitslag | score, puntentelling              |
| What a tournament is played on (its venue)                      | baan, tafel, veld, bord                             | the word the tournament is set to |
| Not playing this round                                          | rust                                                |                                   |
| The two roles in a ladder match                                 | uitdager, uitgedaagde                               |                                   |
| Keep a score or a ladder match ("Opslaan")                      | opslaan                                             | bewaren                           |
| Put a new player on the list ("Toevoegen")                      | toevoegen                                           |                                   |
| Make a new tournament ("Toernooi starten")                      | starten                                             |                                   |

The two rules pages keep their own text, including "deelnemers" and "scores".

**The sport is a setting.** Two values follow what is played, and every text below that shows "baan", "banen" or "10 punten" is an example of them:

- A tournament has a **venue**, chosen when it starts: "Banen" (the default), "Tafels", "Velden" or "Borden". Its singular and plural replace "baan" and "banen" in the form, the match cards and the error messages of that tournament, for example "Tafel 2" and "8 spelers op 2 tafels".
- The ladder has a **winning score** from 1 to 99, 10 by default, set on `/ladder/settings`. It replaces the 10 in the ladder texts and is the highest value of the "Punten" fields.

### Shared texts

Texts that appear on more than one page or belong to no single page. Page texts are in "Page specs".

**Page titles:** `<page> | Blaco` on all eleven pages. A tournament uses its own name as `<page>`.

**Header:** "Blaco", "Ranglijst", "Toernooien", "Ladder", "Spelers", "Nieuw toernooi", "Wedstrijd registreren". Navigation name: "Hoofdmenu". Page links: "Bekijk de toernooien", "Gespeelde wedstrijden", "Spelregels", "Instellingen".

**Status tags:** "Gepland", "Bezig", "Afgerond". **Round mark:** "Nu".

**Table headers:** "#", "Speler" ("Team" in a tournament with fixed teams), "Toernooien", "Gespeeld", "Gewonnen", "Saldo", "Gemiddeld", "Punten".

**Counts.** One number decides singular or plural: singular when it is exactly 1, plural for every other value, also 0.

| Text                                         | Deciding number | Singular (it is 1)         | Plural (any other value)      |
| -------------------------------------------- | --------------- | -------------------------- | ----------------------------- |
| `{players}` speler(s)                        | `{players}`     | 1 speler                   | 9 spelers                     |
| `{courts}` baan/banen                        | `{courts}`      | 1 baan                     | 2 banen                       |
| `{played}` van `{total}` wedstrijd(en)       | `{total}`       | 0 van 1 wedstrijd gespeeld | 1 van 18 wedstrijden gespeeld |
| elke ronde rust/rusten `{resting}` speler(s) | `{resting}`     | elke ronde rust 1 speler   | elke ronde rusten 3 spelers   |

"`{count}` van minimaal 4 spelers gekozen" is always "spelers", because the noun belongs to the 4. "`{0}`" in the overlay texts is PrimeReact's own placeholder.

"gespeeld", "gewonnen" and "punten" do not change, with one exception: a match that is played to one point says "1 punt".

**Text for screen readers only:**

| Where                             | Text                                                                           |
| --------------------------------- | ------------------------------------------------------------------------------ |
| Match card                        | name "Baan {court}: {names} tegen {names}"; inputs "Punten van {names}" (kept) |
| Table header "#"                  | "Plek"                                                                         |
| Medal                             | "Gouden medaille", "Zilveren medaille", "Bronzen medaille"                     |
| Winner star                       | "Winnaar"                                                                      |
| Crown on ladder level 1           | "Bovenaan de ladder"                                                           |
| Level number on the ladder        | "Trede " before the number                                                     |
| Match list rows                   | "Uitdager: " and "Uitgedaagde: " before the name                               |
| Avatar                            | empty `alt`: the name is always next to it                                     |
| Select-all box in the player list | "Alle spelers kiezen"                                                          |
| Close button of the player list   | "Sluiten"                                                                      |

**Overlays.** PrimeReact shows English by default. Add one Dutch locale with these values and select it for the whole app.

| Key                                           | Text                                                                                               |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `emptyMessage`                                | "Er zijn nog geen spelers. Voeg ze toe bij Spelers."                                               |
| `emptyFilterMessage`, `emptySearchMessage`    | "Niemand gevonden. Probeer een andere naam."                                                       |
| `emptySelectionMessage`                       | "Nog niemand gekozen. Kies minimaal 4 spelers."                                                    |
| `selectionMessage`                            | "{0} gekozen"                                                                                      |
| `searchMessage`                               | "{0} gevonden"                                                                                     |
| Search field in a list (placeholder and name) | "Zoek op naam"                                                                                     |
| `close` (top level and `aria`)                | "Sluiten"                                                                                          |
| `clear`, `today`                              | "Wissen", "Vandaag"                                                                                |
| `chooseDate`, `chooseMonth`, `chooseYear`     | "Kies een datum", "Kies een maand", "Kies een jaar"                                                |
| `prevMonth`, `nextMonth`                      | "Vorige maand", "Volgende maand"                                                                   |
| `prevYear`, `nextYear`                        | "Vorig jaar", "Volgend jaar"                                                                       |
| `prevDecade`, `nextDecade`                    | "Vorige tien jaar", "Volgende tien jaar"                                                           |
| `prevHour`, `nextHour`                        | "Een uur eerder", "Een uur later"                                                                  |
| `prevMinute`, `nextMinute`                    | "Een minuut eerder", "Een minuut later"                                                            |
| `monthNames`                                  | januari, februari, maart, april, mei, juni, juli, augustus, september, oktober, november, december |
| `monthNamesShort`                             | jan, feb, mrt, apr, mei, jun, jul, aug, sep, okt, nov, dec                                         |
| `dayNames`                                    | zondag, maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag                                   |
| `dayNamesShort`, `dayNamesMin`                | zo, ma, di, wo, do, vr, za                                                                         |
| `firstDayOfWeek`, `weekHeader`                | 1, "Wk"                                                                                            |

### Error messages

**From the browser (client side):**

| When                                                  | Text                                                                                                                          |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| No connection, on every form                          | "Dat is niet gelukt: er is geen verbinding. Controleer je internet en probeer het opnieuw."                                   |
| Failed request without a message                      | "Dat is niet gelukt. Probeer het opnieuw."                                                                                    |
| Match card: total wrong                               | "Het totaal moet {points} punten zijn. Pas de punten aan." (for example "Het totaal moet 16 punten zijn. Pas de punten aan.") |
| Match card, "eerste tot": wrong result                | "De winnaar heeft {points} punten en de ander minder. Pas de punten aan."                                                     |
| Match card, "eerste tot": one side empty              | "Vul bij beide kanten punten in. De winnaar heeft {points} punten."                                                           |
| Match card, free result: one side empty               | "Vul bij beide kanten punten in."                                                                                             |
| Match card: one side empty                            | "Vul bij beide kanten punten in. Het totaal moet {points} punten zijn."                                                       |
| Ladder match: no challenger                           | "Kies een uitdager."                                                                                                          |
| Ladder match: date empty, unreadable or in the future | "Vul een datum en tijd in die niet in de toekomst ligt, bijvoorbeeld 23-12-2026 16:30."                                       |
| Ladder match: no defender                             | "Kies een uitgedaagde."                                                                                                       |
| Ladder match: a points field empty                    | "Vul bij beide spelers de punten in."                                                                                         |

The ladder match form sets `noValidate`, so these show instead of the browser's own bubble in the browser's language.

**From the server** (`src/services`, `src/utils/api.ts`). The page shows the message as it arrives, without a prefix or a second message. Only the ones in the second table change, in wording only.

| Stays as it is                                                                                    | Note                                                                                                        |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| "Kies een uitdager."                                                                              |                                                                                                             |
| "Vul in wanneer de wedstrijd is gespeeld."                                                        |                                                                                                             |
| "Vul een naam in."                                                                                |                                                                                                             |
| "Kies de spelers die meedoen."                                                                    | the form prevents it                                                                                        |
| "Kies een aantal rondes van 1 tot 40."                                                            |                                                                                                             |
| "Kies een aantal punten per wedstrijd van {min} tot {max}."                                       | 4 to 99 when the points are shared, 1 to 99 for "eerste tot"; the form keeps the number within these limits |
| "Kies hoe jullie de punten tellen."                                                               | the form always sends a way of scoring                                                                      |
| "Vul een startdatum in, bijvoorbeeld 23-12-2026."                                                 | the form prevents it                                                                                        |
| "Een wedstrijd is klaar bij {points} punten. Geef de winnaar {points} punten en de ander minder." | a tournament match with "eerste tot"                                                                        |
| "Vul hele getallen van 0 tot 99 in."                                                              | a tournament match with a free result                                                                       |
| "Kies waarop jullie spelen."                                                                      | the form always sends a venue                                                                               |
| "Kies hoe de teams worden gemaakt."                                                               | the form always sends a format                                                                              |
| "Vaste teams zijn met een even aantal spelers. Kies een speler erbij of haal er een weg."         | the form prevents it                                                                                        |
| "De teams kloppen niet met de gekozen spelers. Herlaad de pagina en kies opnieuw."                | the form prevents it                                                                                        |
| "Kies een aantal punten van 1 tot 99."                                                            | ladder settings; the form prevents it                                                                       |
| "Dit toernooi bestaat niet."                                                                      | never shown: the 404 page appears                                                                           |

| Today                                                                  | New wording                                                                                       |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| "De uitdager mag alleen iemand van de trede erboven uitdagen."         | "De uitdager mag alleen iemand van de trede erboven uitdagen. Herlaad de pagina en kies opnieuw." |
| "Een wedstrijd is klaar als één speler 10 punten heeft."               | "Een wedstrijd is klaar bij 10 punten. Geef de winnaar 10 punten en de ander minder."             |
| "Er is al een speler met deze naam."                                   | "Er is al een speler met deze naam. Zet er bijvoorbeeld een achternaam bij."                      |
| "De scores moeten hele getallen zijn en samen {points} punten tellen." | "Vul hele getallen in. Samen moeten ze {points} zijn."                                            |
| "Er ging iets mis." (also the fallback in `sendJson`)                  | "Dat is niet gelukt. Probeer het opnieuw."                                                        |
| "Een van de gekozen spelers bestaat niet."                             | "Een van de gekozen spelers bestaat niet meer. Herlaad de pagina en kies opnieuw."                |
| "Deze wedstrijd bestaat niet."                                         | "Deze wedstrijd bestaat niet meer. Herlaad de pagina."                                            |
| "Een naam is maximaal 255 tekens lang." (player)                       | "De naam is maximaal 255 tekens lang. Maak de naam korter."                                       |
| "De naam is maximaal 255 tekens lang." (tournament)                    | "De naam is maximaal 255 tekens lang. Maak de naam korter."                                       |
| "Geef het toernooi een naam."                                          | "Vul een naam in."                                                                                |
| "Een speler kan maar één keer meedoen."                                | "Een speler kan maar één keer meedoen. Kies elke speler één keer."                                |
| "Een Americano heeft minimaal 4 spelers nodig."                        | "Een toernooi heeft minimaal 4 spelers nodig. Kies er minimaal 4."                                |
| "Een Americano heeft maximaal 40 spelers."                             | "Een toernooi heeft maximaal 40 spelers. Kies er maximaal 40."                                    |
| "Met {players} spelers speel je op 1 baan."                            | "Met {players} spelers speel je op 1 baan. Pas het aantal banen aan."                             |
| "Met {players} spelers speel je op 1 tot {courts} banen."              | "Met {players} spelers speel je op 1 tot {courts} banen. Pas het aantal banen aan."               |

These English messages do not reach the user and stay as they are:

- "Method … is not allowed." (`src/utils/api.ts`): the app only sends allowed methods.
- The `RangeError` messages in `src/domain/americano.ts` ("A player can only take part once.", "An Americano needs at least 4 players.", "An Americano has at most 40 players.", "The number of courts does not fit the players.", "Rounds must be between 1 and 40."): `TournamentService` checks the same limits first.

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

White on every page. It holds, in this code order:

1. **App name** "Blaco", a link to `/`. Plain text, heavy weight, never wraps.
2. **Action button**: "Wedstrijd registreren" (to `/ladder/matches/create`) under `/ladder`, otherwise "Nieuw toernooi" (to `/tournaments/create`).
3. **Navigation** (`nav`, name "Hoofdmenu"): Ranglijst, Toernooien, Ladder, Spelers. The current link has `aria-current="page"`, a heavier weight and a black bar under it, so the page colour is not the only signal. Each label stays on one line.

The action goes to a page, so it is a link styled as a button.

**At 360px** (two rows, 107px high, scrolls away with the page; the same up to 767px):

```
| Blaco                      [ Nieuw toernooi ] |   row 1, 44px targets
| Ranglijst  Toernooien  Ladder  Spelers        |   row 2, tabs 48px
```

**At desktop width** (768px and up, one row, 63px high, stays fixed):

```
| Blaco               Ranglijst Toernooien Ladder Spelers     [ Nieuw toernooi ] |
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
3. Page links, each a 44px target with an underline: the link to a related page if any, then **Spelregels** (`/rules` on the ranking and tournament pages, `/ladder/rules` on the ladder pages).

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

- A `ul`; each item is one white card with the same outline, radius and padding.
- One column. `/players` uses two or more columns from 768px.
- A card that is a link is one target as a whole and has a shadow and a chevron at the right. A card that is not a link has neither.
- Names follow the name rule: in full, no ellipsis.

### Ranked table

One table pattern (`StandingsTable`) for the ranking and a tournament.

- Rank is always a readable number. A medal sits next to the number for ranks 1 to 3, **only for players with at least one played match**. Tied players share rank and medal, so there can be more than three medals. The medal has a text alternative or is decorative next to the number.
- The table is a white box with an outline. The rows that have a medal are gold, silver or bronze, under the same rule as the medal; the medal in them is white with a black ribbon.
- Points are the heaviest text in the row. All numbers use tabular figures.
- Names take at most two lines, then an ellipsis; long words break inside those lines. From 768px the table is at most 736px wide. With the cell padding and column widths from DESIGN.md, this leaves 139px for the name next to the avatar on the ranking and 238px on a tournament. A wide name of about 30 characters can therefore be cut on the ranking.

**Wide view (768px and up):** every column, none hidden: #, Speler (with avatar), Toernooien (ranking only), Gespeeld, Gewonnen, Saldo, Gemiddeld, Punten.

**Compact view (below 768px):** three columns: #, Speler, Punten. No avatar. A second line under the name holds the counts, so the name gets 190px at 360px (150px at 320px), with the cell padding and column widths from DESIGN.md.

The table below is about the compact view only. "Hidden" means hidden below 768px; the wide view shows all these columns.

| Column     | Ranking `/`           | Tournament page       | Why                                                                                                                          |
| ---------- | --------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Gespeeld   | adapted (second line) | adapted (second line) | Gives the points their context; as a column it squeezes the name                                                             |
| Gewonnen   | adapted (second line) | adapted (second line) | First tie-breaker, so it explains the order                                                                                  |
| Gemiddeld  | adapted (second line) | hidden                | The rules page offers it for comparing people who miss tournaments; inside one tournament everyone rests about equally often |
| Saldo      | hidden                | adapted (second line) | Second tie-breaker: it decides places inside one tournament; over all tournaments ties that far are rare (assumption)        |
| Toernooien | hidden                | not shown             | Gespeeld already shows how active a player is                                                                                |

Second line on the tournament page: `{played} gespeeld · {wins} gewonnen · saldo {difference}`, for example `1 gespeeld · 1 gewonnen · saldo +6`. On the ranking: `{played} gespeeld · {wins} gewonnen · gemiddeld {average}`, for example `3 gespeeld · 2 gewonnen · gemiddeld 13,7`. It may wrap to two lines. It wraps between items, never inside one, and no line starts or ends with a dot.

### Status tag

"Gepland", "Bezig" or "Afgerond". It is a label, not a control:

- word plus a small icon of a different shape per status, so colour is not needed;
- a pale fill inside a card, white straight on the page colour;
- flat: no control outline, no shadow, no hover, not focusable;
- on the line with meta text, never in a row with links or buttons.

### Match card

One `form` per match, named "Baan {court}: {names} tegen {names}" (keep the existing accessible name). Inputs keep the names "Punten van {names}".

Code order: court and save state, side A names, score A, side B names, score B, hint, button, error.

A white card. The court is a tilted sticker, "Baan {court}", in the colour of its court: blue, pink, green and violet for courts 1 to 4, repeating from court 5. The winning stored score is black with light numerals; while someone types, the box is white.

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
- Names follow the name rule: always in full, never cut off.
- The button is full width.

**At 768px and up:** one row, `names A | score A – score B | names B`, side B right-aligned, button at the right.

**Save state.** Text plus icon, at the right of the court sticker, announced politely (`aria-live="polite"`):

| State                         | Label                                             | Button                                      |
| ----------------------------- | ------------------------------------------------- | ------------------------------------------- |
| No score stored               | Nog geen uitslag                                  | none                                        |
| Stored score                  | Opgeslagen                                        | none                                        |
| Typed, not saved              | Niet opgeslagen                                   | Opslaan                                     |
| Both cleared                  | Niet opgeslagen                                   | Uitslag wissen                              |
| Wrong total or one side empty | Niet opgeslagen                                   | Opslaan, disabled, hint (see below)         |
| Saving                        | Niet opgeslagen                                   | loading                                     |
| Saved, page updating          | Opgeslagen (or "Nog geen uitslag" after clearing) | none                                        |
| Save failed                   | Niet opgeslagen                                   | enabled again, error below (`role="alert"`) |

The hint for a wrong total is "Het totaal moet {points} punten zijn. Pas de punten aan.", for example with 24. When one side is empty the hint is "Vul bij beide kanten punten in. Het totaal moet {points} punten zijn." A side can be empty in two cases: someone clears one side (the other keeps its number), or someone types a number above {points} on an empty card (the other side is then not filled in). With both sides empty there is no hint.

- Score entry behaviour stays: typing one score fills in the other, and the button appears only after a change.
- Inputs stay editable after saving; typing a new score is how you correct one. No separate edit button.
- **Saved, page updating:** between a successful save and the reloaded data the card keeps the submitted values as its stored score. So the label and winner are right at once and the button does not come back. Today `saving` turns off before the new data arrives, which shows the button again; fix that.
- **Focus after saving:** the card's `form` gets `tabIndex={-1}`, so script can focus it without adding a tab stop. When the save succeeds and focus was on the button (or has dropped to the page), move focus to the card, with a visible focus ring. If focus is elsewhere (for example Enter in an input, or the user has moved on), leave it.
- The winner is shown only from the stored score, not by colour alone: both names of the winning pair are heavier and each name has its own "winner" icon (text alternative "Winnaar"). One icon for a pair would read as one winner.

### Forms

- Visible label above each field, linked to it, and equal to its accessible name.
- One column below 768px, columns from 768px on both create forms. Primary button last, "Annuleren" before it.
- Errors appear above the buttons with `role="alert"`; typed values are kept.
- While saving, the primary button shows loading and cannot be pressed again.
- Overlays (dropdown, multiselect, calendar) fit a 360px screen.

### Loading, errors and navigation

- Pages are rendered on the server. There is no page skeleton; the previous page stays until the next one is ready.
- If the database fails, Next.js shows its own error page. No custom page.
- Without a connection, saving shows the browser's English message today (for example "Failed to fetch"). Replace it with the Dutch message in "Error messages".
- Data does not refresh by itself. A shared screen or second phone needs a reload to see new scores.

## Flows

### Enter a score between rounds (tournament, phone)

```
Open the app → Toernooien → tap the tournament (latest start date first)
  → the current round is marked "Nu"; scroll to it
  → type one score (the other fills in when the points are shared) → Opslaan
    ◇ saved?  yes → "Opgeslagen", standings follow → next court
              no  → error on the card, values kept → Opslaan again
    ◇ wrong score later? → type the right one → Opslaan
```

On a phone the same page stays open between rounds (assumption).

### Look up who plays next (tournament, phone or shared screen)

```
Open the tournament (reload if it was already open)
  → scroll to the first round marked "Nu"
  → find your name on a court card, or in the "Rust:" line
  → after this round: the next round heading is directly below
```

Known limit: all rounds are listed in order, so later rounds need more scrolling. With 9 players on 2 courts there are 9 rounds; on a phone round 5 starts roughly 2400px down and the standings roughly 5000px down (estimate).

## Page specs

### `/` Ranking

**Page colour:** mint

**Pattern:** ranked table

**Purpose:** Show who leads over all tournaments.

**Entry points:** App name, "Ranglijst" in the header, opening the app.

**Copy:**

| Text        | Final copy                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------- |
| Title       | "Ranglijst \| Blaco"                                                                              |
| Heading     | "Ranglijst"                                                                                       |
| Intro       | "De punten van alle toernooien bij elkaar. Wie bovenaan staat, mag opscheppen."                   |
| Empty state | "Nog geen uitslagen. Start een toernooi of vul een uitslag in, dan verschijnt hier de ranglijst." |

**Content blocks (in order):**

1. Page header: `h1`, intro, page links "Bekijk de toernooien" and "Spelregels".
2. Ranked table with everyone who played at least one match, with gold, silver and bronze rows for the medal ranks.

**States:**

- Default: ranked rows, medals and medal rows for ranks 1 to 3.
- Empty: the empty state text, straight on the page instead of the table.
- Loading and error: see the shared rules.
- Success: not applicable.

**Primary action:** none on the page; "Nieuw toernooi" in the header.

**Exit:** `/tournaments`, `/rules`, header.

### `/tournaments` Tournament list

**Page colour:** blue

**Pattern:** card list (linked cards)

**Purpose:** Find a tournament and open it.

**Entry points:** "Toernooien" in the header, the link on the ranking, "Annuleren" on the create form.

**Copy:**

| Text        | Final copy                                                               |
| ----------- | ------------------------------------------------------------------------ |
| Title       | "Toernooien \| Blaco"                                                    |
| Heading     | "Toernooien"                                                             |
| Intro       | none                                                                     |
| Empty state | "Het speelschema is nog leeg." with the link "Start het eerste toernooi" |

**Content blocks (in order):**

1. Page header: `h1` "Toernooien", page link "Spelregels".
2. Card list, latest start date first. Each card: name; status tag and start date; "{players} spelers · {played} van {total} wedstrijden gespeeld", for example "9 spelers · 1 van 18 wedstrijden gespeeld" (singular forms in "Shared texts"); chevron.

**States:**

- Default: list.
- Empty: the empty state text; its link is a 44px target.
- Long name: wraps inside the card.
- Loading and error: see the shared rules.

**Primary action:** tap a tournament → `/tournaments/[id]`.

**Exit:** a tournament, `/tournaments/create`, `/rules`.

### `/tournaments/[id]` Tournament

**Page colour:** blue

**Pattern:** ranked table and match cards

**Purpose:** Enter scores, see who plays where and follow the standings.

**Entry points:** A card in the tournament list; after creating a tournament.

**Copy:**

| Text              | Final copy                                                                                                                                                                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title             | "{name} \| Blaco"                                                                                                                                                                                                                                                                       |
| Heading           | "{name}", the tournament name                                                                                                                                                                                                                                                           |
| Intro (meta line) | "{date} · {players} spelers · {teams} · {points} punten per wedstrijd · {played} van {total} wedstrijden gespeeld", where `{teams}` is "wisselende partners" or "vaste teams". With "eerste tot" the points part is "eerste tot {points} punten" and with a free result "vrije uitslag" |
| Section headings  | "Rondes", "Ronde {round}", "Stand"                                                                                                                                                                                                                                                      |
| Resting line      | "Rust: {names}", names separated by commas                                                                                                                                                                                                                                              |
| Round mark        | "Nu"                                                                                                                                                                                                                                                                                    |
| Empty state       | none: the page always has rounds and players                                                                                                                                                                                                                                            |

`{date}` is the start date of the tournament. Example meta line: "18 december 2026 · 9 spelers · wisselende partners · 24 punten per wedstrijd · 1 van 18 wedstrijden gespeeld". Example resting line: "Rust: Anna, Bram, Chris".

**Content blocks (in order), phone:**

1. Page header: `h1` tournament name; status tag and meta line; page link "Spelregels".
2. `h2` "Rondes". All rounds, expanded, in order. Per round: `h3` "Ronde {round}", a match card per court, then the resting line when players rest.
3. `h2` "Stand" with the ranked table. With fixed teams it has one row per team, with both players one under the other and the column header "Team".

**Content blocks (in order), 768px and up:** header, "Stand", "Rondes" (user decision: standings on top on desktop).

The phone order applies in every tournament state (user decision). Render the standings block twice with different heading ids and hide one.

**States:**

- Planned (no score): every card "Nog geen uitslag". Standings list all players at rank 1 with 0 points; no medals and no medal rows.
- Bezig: the first round with a match without a score is marked "Nu" next to its heading: a black sticker with the word, and a thicker line after the heading.
- Afgerond: no "Nu" mark; medals and medal rows for the top three.
- Odd numbers: "Rust:" lists every resting name and wraps.
- Match card states: see "Match card".
- Unsaved input on one card survives saving another.
- Not found (unknown id): the 404 page.

**Primary action:** "Opslaan" on a match card.

**Exit:** stays on the page; header; `/rules`.

### `/tournaments/create` New tournament

**Page colour:** blue

**Pattern:** none (form)

**Purpose:** Set up a tournament, choose how its teams are made and make its schedule.

**Entry points:** "Nieuw toernooi" in the header, "Start het eerste toernooi" on the empty list.

**Copy:**

| Text           | Final copy                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title          | "Nieuw toernooi \| Blaco"                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Heading        | "Nieuw toernooi"                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Intro          | "Kies wie er meedoen en hoe de teams worden gemaakt. De app maakt het speelschema."                                                                                                                                                                                                                                                                                                                                                                        |
| Teams, choices | "Wisselende partners", "Vaste teams, geloot", "Vaste teams, zelf gekozen"                                                                                                                                                                                                                                                                                                                                                                                  |
| Teams, help    | "Een Americano: elke ronde speel je met een andere partner en de punten die je scoort, tellen voor jezelf.", "De app loot teams van twee. Elk team speelt tegen alle andere teams." or "Je stelt zelf teams van twee samen. Elk team speelt tegen alle andere teams."                                                                                                                                                                                      |
| Team picker    | group names "Team {team}"; fields named "Team {team}, speler 1" and "Team {team}, speler 2" for screen readers                                                                                                                                                                                                                                                                                                                                             |
| Labels         | "Naam", "Startdatum", "Spelers", "Teams", "Jullie spelen op" (choices "Banen", "Tafels", "Velden", "Borden"), the chosen venue ("Banen"), "Rondes", "Telling" (choices "16 punten verdelen", "24 punten verdelen", "32 punten verdelen", "Eerste tot 6", "Eerste tot 10", "Eerste tot 11", "Eerste tot 21", "Vrije uitslag", "Zelf instellen"), and with "Zelf instellen": "Regel" (choices "Punten verdelen", "Eerste tot", "Vrije uitslag") and "Punten" |
| Placeholders   | "Vrijdagmiddagtoernooi", "dd-mm-jjjj", "Kies minimaal 4 spelers"                                                                                                                                                                                                                                                                                                                                                                                           |
| Buttons        | "Annuleren", "Toernooi starten"                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Empty state    | "Een toernooi heeft minimaal 4 spelers nodig." with the link "Voeg eerst spelers toe"                                                                                                                                                                                                                                                                                                                                                                      |

**Content blocks (in order):**

1. Page header: `h1` "Nieuw toernooi", intro, page link "Spelregels".
2. Naam (text) and Startdatum (a day without a time, as `dd-mm-yy`, for example "23-12-2026"; today by default; past and future days are both allowed). Side by side from 768px.
3. Spelers (multiselect with chips, search from 9 players), help line with the count, courts and how many rest.
4. Teams (choice of three ways, "Wisselende partners" by default), with a help line that explains the chosen way.
5. Team picker, only with "Vaste teams, zelf gekozen" and an even number of at least four players: per team a group "Team {team}" with two dropdowns that list all chosen players. The players start two by two in the order they were chosen. Choosing a player in a field swaps that player with the one who was there, so every player is always in exactly one team. Two teams side by side from 768px, one below.
6. Jullie spelen op (choice of the four venues, "Banen" by default), Banen (number with step buttons, labelled with the chosen venue), Rondes (number with step buttons), Telling (choice of the presets and "Zelf instellen", "24 punten verdelen" by default). With "Zelf instellen" two more fields follow on their own row: Regel (choice of three) and Punten (number with step buttons, 4 to 99 when the points are shared and 1 to 99 for "eerste tot"; not shown for a free result). A help line under the choice says what the chosen scoring means: "Jullie spelen tot alle {points} punten verdeeld zijn. De twee uitslagen zijn samen {points}.", "Wie als eerste {points} punten heeft, wint de wedstrijd. De stand telt eerst de gewonnen wedstrijden." or "Elke uitslag kan, ook een gelijkspel. De stand telt eerst de gewonnen wedstrijden.". Two columns from 768px, one below.
7. Error.
8. "Annuleren", "Toernooi starten".

**States:**

- Fewer than four players in the app: no form; the empty state.
- Fewer than four chosen: help "{count} van minimaal 4 spelers gekozen.", for example "2 van minimaal 4 spelers gekozen."; submit disabled.
- No name or no start date: submit disabled; the name field is marked required.
- "Zelf instellen" with the points empty: help "Vul een aantal punten in van {min} tot {max}."; submit disabled.
- Fixed teams with an odd number of players: help "{players} spelers gekozen."; below Teams a warning on a white, outlined sticker with the warning icon, announced politely: "Vaste teams zijn met een even aantal spelers. Kies een speler erbij of haal er een weg."; no team picker; submit disabled.
- Rondes follows the choice until the user sets it: with fixed teams it is the number of rounds in which every team plays every other team, at most 40.
- One court possible: Banen disabled.
- Resting: help "{players} spelers op {courts} baan/banen: " followed by "iedereen speelt elke ronde.", "elke ronde rust 1 speler." or "elke ronde rusten {resting} spelers."
- Resting, one court, for example: "4 spelers op 1 baan: iedereen speelt elke ronde.", "5 spelers op 1 baan: elke ronde rust 1 speler." or "6 spelers op 1 baan: elke ronde rusten 2 spelers."
- Resting, more courts, for example: "8 spelers op 2 banen: iedereen speelt elke ronde.", "9 spelers op 2 banen: elke ronde rust 1 speler." or "11 spelers op 2 banen: elke ronde rusten 3 spelers."
- Long names: chips wrap inside the field, and a single long name wraps inside its chip.
- Saving: submit loading.
- Error: message above the buttons (see "Error messages").
- Success: go to the new tournament.

**Primary action:** "Toernooi starten" → `/tournaments/[id]`.

**Exit:** the new tournament; "Annuleren" → `/tournaments`; "Voeg eerst spelers toe" → `/players`.

### `/rules` Tournament rules

**Page colour:** blue

**Pattern:** none (text)

**Purpose:** Explain how a tournament works, with rotating partners and with fixed teams.

**Entry points:** "Spelregels" on the ranking and tournament pages.

**Copy:**

| Text        | Final copy                       |
| ----------- | -------------------------------- |
| Title       | "Spelregels toernooien \| Blaco" |
| Heading     | "Zo werkt een toernooi"          |
| Intro       | none                             |
| Empty state | none: static text                |

**Content blocks (in order):**

1. `h1` "Zo werkt een toernooi" on the page colour as the page header, without page links.
2. The MDX text, unchanged, on a white sheet at a readable line length.

**States:**

- Default only. The text is static: no empty, loading or error state.

**Primary action:** none on the page (reading); header as usual.

**Exit:** header; browser back; the external link to Wikipedia (opens a new tab).

### `/players` Players

**Page colour:** yellow

**Pattern:** card list (cards without link)

**Purpose:** See who takes part and add a colleague.

**Entry points:** "Spelers" in the header, "Voeg eerst spelers toe" on the create form, the empty ladder.

**Copy:**

| Text        | Final copy                                                    |
| ----------- | ------------------------------------------------------------- |
| Title       | "Spelers \| Blaco"                                            |
| Heading     | "Spelers"                                                     |
| Intro       | none                                                          |
| Form        | label "Nieuwe speler", placeholder "Naam", button "Toevoegen" |
| Empty state | "Nog niemand op de lijst. Voeg jezelf als eerste toe."        |

**Content blocks (in order):**

1. Page header: `h1` "Spelers". No rules link.
2. Form: label, input with the button beside it, error below.
3. Card list, by name. Each card: avatar and full name.

**States:**

- Default: list.
- Empty: the empty state text.
- Empty input: button disabled.
- Saving: button loading.
- Error: message linked to the field (for example "Er is al een speler met deze naam. Zet er bijvoorbeeld een achternaam bij."); the field is marked invalid.
- Success: input cleared, the player appears in its place by name.

**Primary action:** "Toevoegen".

**Exit:** header.

### `/ladder` Ladder

**Page colour:** pink

**Pattern:** ladder levels. This is the one exception to the list and table patterns: the pyramid is the content.

**Purpose:** Show where everyone stands and so who you can challenge.

**Entry points:** "Ladder" in the header; after registering a match; "Annuleren" on the match form.

**Copy:**

| Text              | Final copy                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| Title             | "Ladder \| Blaco"                                                                                       |
| Heading           | "Ladder"                                                                                                |
| Intro             | "Wie is de beste van kantoor? Daag iemand van de trede boven je uit. Als je wint, is die plek van jou." |
| Intro, new ladder | "Wie is de beste van kantoor? Iedereen staat nog onderaan, dus daag uit wie je wilt."                   |
| Intro, empty      | "Wie is de beste van kantoor?"                                                                          |
| Empty state       | "Er staat nog niemand op de ladder." with the link "Voeg spelers toe"                                   |

**Content blocks (in order):**

1. Page header: `h1` (left-aligned), intro, page links "Gespeelde wedstrijden", "Spelregels" and "Instellingen".
2. Levels 1 to 10, top to bottom; empty levels are skipped. Each level is a centred, wrapping row of players: white circle, level number, full name. Level 1 is larger, has a black circle and the crown. The number badges of levels 1 to 3 are gold, silver and bronze.

Each player is a column of fixed width: **96px** for levels 2 to 10 with a **75px** avatar, **128px** for level 1 with a **100px** avatar. The name sits under the avatar, centred, at 14px (16px on level 1), without automatic hyphenation, and follows the name rule. Columns are 8px apart, the rows of one level 16px and two levels 32px.

So a row holds **3 players at 360px** (3 × 96 + 16 = 304 of 328px) and **2 at 320px** (needs 304 of 288px for three), 5 at 640px and 7 from 768px.

**States:**

- Default: levels.
- Empty (no players; today the page is blank): the empty state text and its link to `/players`.
- Everyone on level 10 (new ladder): one wide row, no crown, and the "new ladder" intro.
- Loading and error: see the shared rules.

**Primary action:** none on the page; "Wedstrijd registreren" in the header.

**Exit:** `/ladder/matches`, `/ladder/rules`, `/ladder/settings`, register a match.

### `/ladder/matches` Played matches

**Page colour:** pink

**Pattern:** card list (cards without link). Today this page is a table whose only header is its title, without column headings. The card list replaces that table, and the title moves to the `h1`.

**Purpose:** Look back at played ladder matches.

**Entry points:** "Gespeelde wedstrijden" on the ladder.

**Copy:**

| Text        | Final copy                                                                     |
| ----------- | ------------------------------------------------------------------------------ |
| Title       | "Gespeelde wedstrijden \| Blaco"                                               |
| Heading     | "Gespeelde wedstrijden"                                                        |
| Intro       | none                                                                           |
| Empty state | "Het wachten is op de eerste wedstrijd." with the link "Wedstrijd registreren" |

**Content blocks (in order):**

1. Page header: `h1`, page link "Spelregels".
2. Card list, newest first. Each card: date and time; challenger row (avatar, name, score); defender row (avatar, name, score). The winner has a winner icon (text alternative "Winnaar") and a heavier name and score.

**States:**

- Default: list.
- Empty: the empty state text and its link.
- Long names: wrap; the score stays at the right.
- Loading and error: see the shared rules.

**Primary action:** none on the page; "Wedstrijd registreren" in the header.

**Exit:** header ("Ladder" goes back), `/ladder/rules`.

### `/ladder/matches/create` Register a match

**Page colour:** pink

**Pattern:** none (form)

**Purpose:** Record a ladder result so the ladder updates.

**Entry points:** "Wedstrijd registreren" in the header, the empty match list.

**Copy:**

| Text        | Final copy                                                                             |
| ----------- | -------------------------------------------------------------------------------------- |
| Title       | "Wedstrijd registreren \| Blaco"                                                       |
| Heading     | "Wedstrijd registreren"                                                                |
| Intro       | none                                                                                   |
| Group names | "Uitdager", "Uitgedaagde", for screen readers only: the first label says the same      |
| Labels      | "Uitdager", "Uitgedaagde", "Punten" (twice), "Gespeeld op"                             |
| Placeholder | "Kies een speler" in both dropdowns                                                    |
| Hint        | "Kies eerst een uitdager."                                                             |
| Buttons     | "Annuleren", "Opslaan"                                                                 |
| Empty state | "Voor een wedstrijd heb je twee spelers nodig." with the link "Voeg eerst spelers toe" |

**Content blocks (in order):**

1. Page header: `h1` (new), page link "Spelregels".
2. Group "Uitdager": Uitdager (dropdown, search from 6), Punten (0 to the winning score).
3. Group "Uitgedaagde": Uitgedaagde (dropdown), Punten (0 to the winning score).
4. Gespeeld op (date and time, now by default, not in the future; see "Date field").
5. Error.
6. "Annuleren", "Opslaan".

Two columns from 768px (groups side by side), one below. Each label is linked to its field (today it is not). Each group has its accessible name, so the two "Punten" fields can be told apart.

**Date field:**

- The format is `dd-mm-yy` with a 24-hour time, for example "23-12-2026 16:30". Today it is `dd MM yy`. PrimeReact splits typed text on spaces, so with that format no typed date can be read and the page silently puts in the current time.
- The calendar offers no future dates (`maxDate`).
- An empty, unreadable or future date is never replaced silently. The form keeps what is typed where the field allows it, does not submit, and shows the message in "Error messages". This check is in the form; the server stays as it is.

**States:**

- No challenger: Uitgedaagde disabled, with the hint "Kies eerst een uitdager."
- Challenger with nobody to challenge (for example the player on level 1): the open list says "Er staat niemand boven de uitdager. Kies een andere uitdager." Today it shows PrimeReact's English default.
- Fewer than two players in the app: the form shows, with the empty state above it. With one player the defender list says "Voeg eerst nog een speler toe bij Spelers."
- Saving: "Opslaan" loading, not pressable (today it can be pressed twice).
- Error: message above the buttons, values kept (see "Error messages").
- Success: go to `/ladder`, which shows the new positions.

**Primary action:** "Opslaan" → `/ladder`.

**Exit:** `/ladder` (saved or "Annuleren").

### `/ladder/settings` Ladder settings

**Page colour:** pink

**Pattern:** none (form)

**Purpose:** Set the ladder to what is played.

**Entry points:** "Instellingen" on the ladder.

**Copy:**

| Text    | Final copy                                                                                             |
| ------- | ------------------------------------------------------------------------------------------------------ |
| Title   | "Instellingen ladder \| Blaco"                                                                         |
| Heading | "Instellingen"                                                                                         |
| Intro   | "Stel de ladder in op wat jullie spelen."                                                              |
| Label   | "Punten om te winnen"                                                                                  |
| Help    | "Wie als eerste dit aantal punten heeft, wint de wedstrijd. Gespeelde wedstrijden houden hun uitslag." |
| Buttons | "Annuleren", "Opslaan"                                                                                 |

**Content blocks (in order):**

1. Page header: `h1`, intro, page link "Spelregels".
2. Punten om te winnen (number from 1 to 99 with step buttons), with the help line.
3. Error.
4. "Annuleren", "Opslaan".

**States:**

- Default: the current winning score.
- Empty field: "Opslaan" disabled.
- Saving: "Opslaan" loading.
- Error: message above the buttons, value kept (see "Error messages").
- Success: go to `/ladder`.

**Primary action:** "Opslaan" → `/ladder`.

**Exit:** `/ladder` (saved or "Annuleren"), `/ladder/rules`.

### `/ladder/rules` Ladder rules

**Page colour:** pink

**Pattern:** none (text)

**Purpose:** Explain how the ladder competition works.

**Entry points:** "Spelregels" on the ladder pages.

**Copy:**

| Text        | Final copy                   |
| ----------- | ---------------------------- |
| Title       | "Spelregels ladder \| Blaco" |
| Heading     | "De laddercompetitie"        |
| Intro       | none                         |
| Empty state | none: static text            |

**Content blocks (in order):**

1. `h1` "De laddercompetitie" on the page colour as the page header, without page links.
2. The MDX text on a white sheet. The rule "Degene die als eerste {winning} punten heeft, wint." shows the winning score of the ladder.

**States:**

- Default only.

**Primary action:** none on the page (reading); header as usual.

**Exit:** header ("Ladder" goes back); the external link to Wikipedia.

### 404 (not one of the eleven pages)

The default Next.js 404 page stays, under the shared header with "Nieuw toernooi" and no rules link, on the neutral page colour. Its text is English. No custom page is added.

It prints its own inline `<style>` with `body{color:#000;background:#fff}` and, for dark mode, `body{color:#fff;background:#000}`. That style comes after the global stylesheet, so a plain `body` rule there loses. Override it in `globals.css` with the more specific selector `html body { color: …; background: … }` (`--page-text` and `--page`), which wins in both colour schemes. Also set `html .next-error-h1` to the ink colour for its divider line. No `!important` needed.
