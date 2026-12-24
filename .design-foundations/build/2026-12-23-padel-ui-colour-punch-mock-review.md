# Design Review: colour punch mock

## Rendered Evidence (Step 0)

- Screenshots: `mocks/colour-punch-mock-overview.png` and all eight `mocks/colour-punch-mock-{ranking,tournament,ladder,players}-{360,desktop}.png`
- Extra renders in headless Chrome: contrast, overflow, target sizes and cut-off names measured on all four pages at 320, 360, 768 and 1280px; close-ups of the medal rows and of keyboard focus on "Opslaan" and on a winning score
- Surface: `mocks/colour-punch-mock.html`, four styled pages

## Assessment B: Deterministic Detector

- Command: `node <plugin>/scripts/detect.mjs mocks/colour-punch-mock.html`, redirected to a scratch file
- Exit: 0, ran
- Findings: 156: 155 `nested-cards` and 1 `overused-font`
- Opened only after Assessment A findings were frozen: YES

## Triage

- Baseline (always on): visual and usability
- Ranked tables: checked for alignment and legibility within the baseline. There are no charts, so the data-viz doctrine was not loaded
- Copy: compared with the final texts in JOURNEY.md where they appear. The content-design doctrine was not loaded
- Not applicable: journey (no sequence shown), behavioral and deceptive patterns (no conversion surface)

## Cross-Pillar Findings (one ranked report)

| #   | Severity      | Pillar    | Problem                                                                                                                                                                                                                                                                                                                                                                                                                                           | Principle                                                               | Fix                                                                                                                                                                                                                                                                                                   |
| --- | ------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Major, blocks | usability | The main buttons "Opslaan" and "Toevoegen" are flat black blocks without the hard shadow, while the less important header button has it. The same black block with white heavy text is also the winning score, and black fill also marks "Nu" and the ladder leader. In a match card the button and a result therefore share one look. DESIGN.md says every pressable element has the shadow, so that a shadow always means "you can press this". | Signifiers (Norman); Nielsen #4 consistency; DESIGN.md "Signature move" | Give the main button a visible press cue of its own. An ink shadow directly against an ink fill would not show, so use a light gap between them or a coloured fill with the normal shadow. If flat black is a deliberate choice, change the rule in DESIGN.md and give the winning score another fill |
| 2   | Minor         | visual    | The medal discs disappear into their rows: disc against row is 1.19:1 for gold and 1:1 for silver and bronze. Three identical ink rings remain. The outline is still readable, and the rank number and row colour carry the meaning.                                                                                                                                                                                                              | Figure-ground (Gestalt); DESIGN.md "Expressive moments"                 | Fill the disc with the card colour in these rows, or remove the medal there and keep a text alternative                                                                                                                                                                                               |
| 3   | Minor         | usability | On the desktop ranking a 32-character name is cut to "Annemarijke van Schaijk-…", at 768 and at 1280px. JOURNEY.md expects cutting only from about 40 characters. "Youssef Amrani" also wraps to two lines. The full name shows on a phone.                                                                                                                                                                                                       | Recognition over recall (Nielsen #6); JOURNEY.md "Ranked table"         | Win back name width, for example with less padding on the number columns, or correct the figure in JOURNEY.md                                                                                                                                                                                         |
| 4   | Minor         | visual    | Court orange (`#fd844a`, hue 45) is close to medal bronze (`#e68a53`, hue 50), and both are on the tournament page. DESIGN.md reserves bronze for third place. Court 3 and court 4 also use the mint and pink that colour whole pages elsewhere.                                                                                                                                                                                                  | Similarity (Gestalt); Nielsen #4                                        | Move court 2 away from bronze, for example to a yellow-green or violet                                                                                                                                                                                                                                |
| 5   | Minor         | usability | The current round is marked only by a small "Nu" pill. The court stickers are equally loud in every round, so they draw more attention than the round people look for. On a phone "Nu" is about 1380px down.                                                                                                                                                                                                                                      | Visual hierarchy (ch07); Nielsen #1 visibility of status                | Make "Nu" larger or colour the current round heading, and make stickers in other rounds quieter                                                                                                                                                                                                       |
| 6   | Minor         | visual    | On the ladder "Annemarijke" is hyphenated as "Annemarij-ke", and the name takes four lines.                                                                                                                                                                                                                                                                                                                                                       | Legibility (ch03); JOURNEY.md "Names"                                   | Allow a wider column for long names, or a slightly smaller name size                                                                                                                                                                                                                                  |
| 7   | Note          | detector  | 155 `nested-cards` hits, for example "`<span class="avatar">` is a card inside a card ancestor". They are avatars (110), score inputs (24), court stickers (12), the header button (8) and "Opslaan" (1). None is a content card inside a card. The `overused-font` hit ("overused font "Inter" as a primary face") is a fixed user decision.                                                                                                     | ai-tells.md, nested cards                                               | None: see the justification                                                                                                                                                                                                                                                                           |

## Requirement Fulfillment

### DW-MOCK.1

PREMISE: "the mock renders a viewable surface for the named pages: ranking, tournament, ladder, players, at 360px and desktop width."

EVIDENCE: All eight screenshots show a complete page. A fresh render of each page at 320, 360, 768 and 1280px has no sideways scrolling, and Inter loads. Standings come after the rounds on a phone and before them on desktop, as JOURNEY.md asks.

VERDICT: PASS

### DW-MOCK.2

PREMISE: "text/interactive contrast and applied tokens hold on the rendered pixels (styled)."

EVIDENCE:

- **Contrast holds.** The lowest text pair is 5.78:1 ("Bezig" on white). Other pairs: quiet text on cards 5.86:1, ink on the bronze row 7.49:1, ink on the court stickers 7.90:1 or higher, quiet text on the page colours 9.78:1 or higher, white on black 18.97:1.
- **Targets and focus hold.** Every button, link and input is at least 44px high. The focus ring is clearly visible on the black button and on the black score.
- **Tokens hold in part.** Type, radius, outline and spacing follow DESIGN.md. The shadow token is missing on the two main buttons (finding 1). That is a depth rule, not a colour value, so the exception for provisional colours does not cover it.

VERDICT: PARTIAL

**All requirements met:** NO

## Distinctiveness

Passes. The direction can be named: "sticker scoreboard". One flat colour per page, thick ink outlines, tilted court stickers and full medal rows are choices a generic system would not make.

## Notes (non-blocking)

- DESIGN.md must change if this direction is approved. It now says mint is padel, pink is foosball and `/players` is neutral, while the mock gives each tab its own colour, so padel is green on one page and blue on another. It also says "never white text on a fill" and "the ranked table has no box".
- The mock shows no disabled, loading, error or empty states and no "Gepland" or "Afgerond" tag. They need a check on the new page colours. No requirement asked for them here.
- Row gold and medal gold are two different values (`#f9bd01` and `#e6ad00`), which is visible where they touch.

## Issues

1. The main buttons lack the press cue that DESIGN.md requires and look like the winning score. Major / usability / signifiers and consistency / see finding 1.

If the user has already approved flat black main buttons, this is a DESIGN.md update and no longer a blocker; the rest of the mock passes.

**Verdict: FAIL, one blocker: finding 1**
