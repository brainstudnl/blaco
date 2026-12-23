# Design Review: Phase 2 - Padel UI colour punch

**Verdict: PASS.** No Critical or Major findings. Six Minor findings.

## Rendered evidence (step 0)

- Surface: the running production build at `http://localhost:3201`, database `blaco_punch`, driven in headless Chrome.
- Widths: 320, 360 and 1280px for all ten pages, the 404 page and `/tournaments/999`; states also at 1024px.
- Screenshots: `/tmp/blaco-rv/shots/`.
- States reached with real mouse and key events. Failing, slow and rejected saves were intercepted in the browser. Forced colours was emulated in a light and a dark scheme.
- Test data changed: one score saved on `/tournaments/2` (round 2, court 3) and one player, "Zoe Test", added.

## Assessment B - deterministic detector

- Command: `node <design-for-ai>/scripts/detect.mjs /tmp/blaco-rv/html/*.html > /tmp/blaco-rv/detect.json`, on the ten pages with the CSS inlined.
- Exit: 0 (ran).
- Findings: 274 hits of two rules. `nested-cards` (264) and `overused-font` (10, Inter).
- Opened only after the Assessment A findings were fixed: yes.
- Resolution: none is a defect. Every `nested-cards` hit is a small part with a border and a radius inside a card (header button, avatar, score box, court sticker, dropdown label), not an outlined box with content, which is what DESIGN.md "Never" forbids. Inter is accepted by the user.

## Triage

- Baseline: visual and usability.
- Applied: interaction, responsive, design-systems (token coverage).
- Not applicable: data-viz, behavioral, deceptive-patterns, journey (no page flow changed by these requirements; JOURNEY.md is checked under DW-2.8).
- Deferred: content-design (copy is final per JOURNEY.md and not part of these requirements).

## Findings (one ranked list)

| Severity | Pillar        | Problem                                                                                                                                                                                                                                   | Principle                                                  | Fix                                                                                                                                   |
| -------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Minor    | interaction   | In the player multiselect, the arrow keys do not move between options: focus stays in the search field, or on the option. Tab reaches them one by one, so a list of 25 takes many key presses. This is likely PrimeReact's own behaviour. | Nielsen #7 (efficiency); WAI-ARIA listbox keyboard pattern | Add arrow key movement, or accept it as a library limit                                                                               |
| Minor    | usability     | In forced colours every calendar day gets a visible box, because the transparent borders are painted. The border that marks today then looks like all the others, so today is lost when another day is selected.                          | Nielsen #1 (visibility of status)                          | In `@media (forced-colors: active)`, give `td > span` a `Canvas` border and today a `CanvasText` border (`src/styles/primereact.css`) |
| Minor    | visual        | In forced colours the dot before an `h2` disappears and leaves an indent ("Rondes"), and the lines after the round headings disappear. The current round keeps its "Nu" pill.                                                             | Gestalt, common region and continuity                      | Draw both with a border, or set `CanvasText` in forced colours                                                                        |
| Minor    | responsive    | The 404 page scrolls although its content is one line: 995px of document on an 800px screen, 1059px on a 900px screen. The framework's error block is a full screen high and sits under the header. The colour still fills all of it.     | Nielsen #8 (minimalist design)                             | Limit the height of that block to the screen minus the header                                                                         |
| Minor    | design-system | `DESIGN.md`, "Decisions and open questions", still says it is waiting for the user's confirmation and that the status is "proposed", while its header says "locked". This is inside DESIGN.md, so it does not fail DW-2.8.                | Nielsen #4 (consistency); single source of truth           | Remove the two stale sentences                                                                                                        |
| Minor    | usability     | The date calendar closes on Tab. A keyboard user gets into the grid only with arrow down, and nothing says so. Typing the date still works.                                                                                               | Nielsen #6 (recognition over recall)                       | Accept as library behaviour, or add a button that opens the calendar                                                                  |

## Requirement fulfillment

### DW-2.1

PREMISE: "Token coverage: every colour comes from a semantic token in DESIGN.md, with no hard-coded colours in components."
EVIDENCE: A search of `src/` for hex, `rgb()`, `hsl()`, `color-mix` and named colours outside `tokens.css` found none. The only other colour values are system colours (`Canvas`, `CanvasText`, `Highlight`, `HighlightText`) inside `forced-colors` blocks. The CSS block in DESIGN.md and `src/styles/tokens.css` are identical apart from blank lines. No component reads a page ramp step; the medal, court, error and warning tokens used are roles that DESIGN.md names.
VERDICT: PASS

### DW-2.2

PREMISE: "At 360px and desktop width, all ten pages and the 404 page have the background from the colour decisions table, and the header is white on each."
EVIDENCE: Computed body background at 320, 360 and 1280px: `/` `rgb(171,239,210)`; the three tournament routes and `/rules` `rgb(190,228,255)`; the four ladder routes `rgb(255,187,223)`; `/players` `rgb(247,229,122)`; 404 and unknown tournament id `rgb(228,233,231)`. Header `rgb(252,253,252)` on every one. Client navigation between the four tabs changes `data-page` and the colour with it.
VERDICT: PASS

### DW-2.3

PREMISE: "A court has the same sticker colour in every round, and court 5 repeats the colour of court 1."
EVIDENCE: `/tournaments/2`: over all rounds there are exactly five label and colour pairs. Baan 1 `#4eb5f6`, Baan 2 `#ff70bb`, Baan 3 `#00d7a0`, Baan 4 `#b296ff`, Baan 5 `#4eb5f6`. The other tournaments match.
VERDICT: PASS

### DW-2.4

PREMISE: "Saved, unsaved, error, saving and unplayed match cards are distinguishable, also in greyscale."
EVIDENCE: Compared in a greyscale render. Saved: check and "Opgeslagen", bold names with stars, black winning score. Unplayed: dashed circle, "Nog geen uitslag", empty boxes. Unsaved: diamond, bold "Niet opgeslagen", black button with shadow. Error: the same plus a warning icon and the message below the button. Saving: spinner in the button, pressed and without shadow. A wrong total also shows a message and a grey disabled button.
VERDICT: PASS

### DW-2.5

PREMISE: "Buttons and inputs show designed default, hover, focus, pressed, disabled and loading states on each page colour."
EVIDENCE: Header button on mint, blue, pink, yellow and neutral: shadow at rest, lifted on hover, on its shadow when pressed, double ring on focus. Main button on yellow, pink and blue: the same, plus grey disabled and a spinner while loading ("Toevoegen", "Opslaan", "Toernooi starten"). "Annuleren": thicker underline, pale fill when pressed, ring on focus. Step buttons: rest, hover, pressed, disabled. Text inputs, dropdown and multiselect on their page colours: white, pale page hover, double ring, grey disabled, red outline and pale fill when invalid. Inputs have no loading state in DESIGN.md. Pages without a given control (no inputs on the mint and neutral pages) have nothing to show.
VERDICT: PASS

### DW-2.6

PREMISE: "Rendered text passes WCAG AA; outlines and focus reach ≥3:1. (Disabled controls are exempt.)"
EVIDENCE: A computed check of every visible text node and placeholder on all pages at 360px found nothing below 4.5:1; the lowest is 4.87:1 ("Afgerond"). Outlines and focus rings are ink (12:1 or more on every page colour); the invalid outline is at least 4.16:1.
VERDICT: PASS

### DW-2.7

PREMISE: "There is no sideways scrolling at 320px, controls on a phone are at least 44px high (measure the border box, getBoundingClientRect), and names in the ranked table still fit within two lines at 360px."
EVIDENCE: `scrollWidth` is 320 on every page and on the 404 at 320px, also with the dropdown, multiselect and calendar open. Buttons, inputs, links, options (44px or more), chips (48px or more), chip remove, select-all, close, calendar days and arrows are at least 44px. The only smaller boxes measured (42px) are the label and trigger inside a 48px dropdown. The three longest names take two lines at 360px and at 320px, none clipped (`scrollHeight` equals `clientHeight`).
VERDICT: PASS

### DW-2.8

PREMISE: "JOURNEY.md has no statement that contradicts DESIGN.md, such as the two sport sections or a neutral `/players`."
EVIDENCE: Both files read in full. JOURNEY.md gives `/players` yellow, says the colour marks the page and not the sport, and matches DESIGN.md on the route colours, header, court colours, medal rows, black winner, name widths and tags. The only neutral page is the 404.
VERDICT: PASS

### DW-2.9

PREMISE: "On a page shorter than the screen and on overscroll the page colour fills the screen, and in forced-colours mode the winner, the current tab and all controls stay recognisable."
EVIDENCE: Short pages (`/ladder/matches` and the two create forms) are filled to the bottom. The root element is transparent, so the body colour paints the canvas, which is what overscroll shows; the elastic scroll itself cannot be produced in headless Chrome and was not seen on a phone. Forced colours: winning scores take `Highlight`, stars stay, the current tab keeps its bar, buttons and fields keep outlines, disabled controls take the system grey colour, a selected option and day keep the highlight and check.
VERDICT: PASS

### DW-2.10

PREMISE: "Your own review returns no Critical findings."
EVIDENCE: The list above has Minor findings only.
VERDICT: PASS

**All requirements met:** yes

## Edge cases

| Case                                            | Seen                                                                                                              | Result |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------ |
| Short page and overscroll                       | See DW-2.9 (overscroll by canvas colour, not on a device)                                                         | PASS   |
| Court 5 and up                                  | Court 5 is blue; no tournament has court 6, the rule is `(court - 1) % 4`                                         | PASS   |
| Tilted sticker in a narrow card                 | Not clipped or overlapping at 320px                                                                               | PASS   |
| Tied players sharing a medal row                | Two players at rank 1 both gold                                                                                   | PASS   |
| Top three without a played match                | Rank 3 and the planned tournament's rank 1 rows stay white, no medal                                              | PASS   |
| Overlays: open, hover, keyboard focus, selected | Dropdown, multiselect and calendar each show a pale hover, an inside ring and a black selected item with a check  | PASS   |
| Error, disabled and loading states              | See DW-2.4 and DW-2.5                                                                                             | PASS   |
| Avatar with a photo                             | Anna's photo in cards, lists and the ladder; on ladder step 1 it covers the black fill, crown and gold "1" remain | PASS   |
| 404 inline style                                | Neutral background and ink text also with a dark colour scheme                                                    | PASS   |
| Forced colours                                  | See DW-2.9                                                                                                        | PASS   |

## Notes (non-blocking)

- At 1280px the ranking cuts "Bartholomeus-Jan van Oosterhout" and "Christiaanwillemsenvandenbergsen" with an ellipsis after two lines. JOURNEY.md allows this.
- Ladder step 1 without a photo shows the black circle with light initials (checked by failing the photo load).
- Distinctiveness: the surface has a nameable direction (flat colour per page, sticker outlines, hard shadow) and choices a generic system would not make. It passes the ai-tells check.
- This is a heuristic review. It finds likely problems, not how often users meet them, and no screen reader or physical phone was used.
