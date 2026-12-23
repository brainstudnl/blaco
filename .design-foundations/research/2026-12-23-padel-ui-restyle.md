# Padel UI restyle: a playful, cohesive look for Brainstud Padel

**Summary:** Give the Brainstud Padel app (padel Americano tournaments, an overall ranking, a players page and a foosball ladder) its own chunky, bright, playful identity, so it stops looking like a stock component-library demo and every page reads as one product.

- **Date:** 2026-12-23
- **Status:** confirmed (direction and scope confirmed by the user; the open questions below are for planning)
- **Branch:** `padel-ui`, stacked on `padel-americano`
- **Deliverable:** shipped code on this branch, not only mocks. The restyle is done when every page in the inventory uses the shared tokens and layout rules, and no page still shows the stock PrimeReact theme.

## Open questions

1. **Lead device (assumption, not confirmed).** The user was asked which device wins when layout decisions conflict and skipped the question. Plan on "phone leads": score entry between rounds is the most demanding moment. Desktop and the shared screen get the same layout with more room; the shared screen gets no view of its own. Check this assumption with the user when showing the first mock.
2. **Design DNA values.** The character is fixed under Direction; the values are not. Still to choose: the palette (base surface, ink colour, the padel accent, the foosball accent, status colours), the display font and the body font, and the sizes of outline, radius and shadow offset.
3. **Wordmark.** The header shows the name "Brainstud Padel". Whether it is set as plain text in the display font or gets a small mark next to it is undecided.
4. **Where the two rules links go.** `/rules` (padel) and `/ladder/rules` (foosball) are reached today through one floating help icon in the bottom-right corner that switches per section. They need a home in the header or the page chrome.
5. **Navigation on a phone.** Today the links stack above the action button below 512px. The pattern for four links plus one action on a narrow screen is undecided.
6. **PrimeReact theming mechanism.** Today a full theme stylesheet is loaded from `public/themes/lara-dark-purple/theme.css`. Whether to replace it with an own theme file, override its CSS variables, or switch to unstyled components with own CSS is a planning decision.
7. **Fonts: source and loading.** Self-hosted or from a font service, and which licence. The display font must cover Dutch text and have clear numerals.

## What it is

A small internal web app for colleagues at Brainstud who play padel together and keep a foosball ladder at the office. The interface language is Dutch.

| Page              | Route                                       | What it shows                                        | Section  |
| ----------------- | ------------------------------------------- | ---------------------------------------------------- | -------- |
| Ranking           | `/`                                         | Points of all padel tournaments added up, in a table | Padel    |
| Tournaments       | `/tournaments`                              | List of tournaments with status, date and progress   | Padel    |
| Tournament detail | `/tournaments/[id]`                         | Rounds, a card per match with score entry, standings | Padel    |
| New tournament    | `/tournaments/create`                       | Form: name, players, points per match                | Padel    |
| Padel rules       | `/rules`                                    | Rules text (MDX)                                     | Padel    |
| Players           | `/players`                                  | The players                                          | Shared   |
| Ladder            | `/ladder`                                   | The foosball ladder in levels                        | Foosball |
| Ladder matches    | `/ladder/matches`, `/ladder/matches/create` | Played ladder matches and registering one            | Foosball |
| Ladder rules      | `/ladder/rules`                             | Rules text (MDX)                                     | Foosball |

## Who uses it and where

The same group of colleagues for both sports, casually.

- **Phone at the court (padel):** someone enters scores between rounds and others look up who plays next.
- **Desktop at the office (both sports):** checking the ranking, correcting scores, registering a foosball match.
- **Shared screen (padel):** a laptop or TV showing the tournament page to a group. It uses the normal pages; it must stay readable, but nothing is designed specially for it.

## The problem today

The user's words: "a bit bland and not cohesive". Confirmed pains:

- **Looks generic.** It is the unmodified PrimeReact "lara purple" theme with Inter. Nothing gives the app a character of its own.
- **Nav and chrome.** Navigation is a row of plain text links with an animated underline. There is no app name or logo. The theme toggle and the rules link float in the bottom-right corner of the screen.
- **Pages do not match.** The ladder page centres its header, the other pages align left. Tournaments are cards, the ranking and ladder are tables, and each page module sets its own spacing and font sizes. There are no shared design tokens; values such as `0.6rem`, `0.8rem`, `1.6rem` and `0.875rem` are repeated by hand per file.

"Flat hierarchy" was offered as a pain and not picked. Making scores, ranks and the current round stand out is allowed (see Scope) but is not what the user asked for; do not reorganise pages for it.

## Direction

**Feel: a playful office game.** Light-hearted, made for a group of colleagues rather than for a sports club or a company. It is still a scoreboard: playfulness never costs legibility of names, scores and ranks.

**Flavour: chunky and bright.** The reference is a sticker sheet or a board game box. Concretely:

- thick outlines in one dark ink colour around cards, buttons and inputs;
- rounded shapes;
- a few bold flat colours on a light base surface, no gradients and no soft blurs;
- hard offset shadows (a solid block offset down-right, not a blur);
- a characterful display font for headings and for numbers such as scores and ranks, with a plain readable font for body text.

Rejected flavours, as calibration: arcade/retro (neon on dark, pixel details), soft and friendly (pastels, soft shadows), sports-TV parody (mock-serious broadcast graphics).

**One family, two accents on a neutral base.** All pages share layout, type and components.

- Shared parts (the header, the Players page) use the neutral base: ink outlines on the light surface.
- Padel pages use the padel accent, foosball pages the foosball accent, as marked in the Section column above.
- Status colours (tournament status tags, errors) must stay distinguishable from both accents.

**Brainstud by name only.** The header carries the name "Brainstud Padel". No Brainstud logo, brand colours or house style.

**Playful means: small touches.** Allowed besides colour, outline and type:

- medals or a crown for the top three (a crown image already exists at `public/images/crown.svg`);
- lighter wording in headings and empty states, in Dutch;
- a little movement on hover and press, switched off under `prefers-reduced-motion`.

Not allowed: drawn illustrations, stickers or a mascot. No new image assets beyond simple icons.

**Light only.** One light theme. The dark theme (the current default), the theme toggle and the dark theme files go away.

## Scope and constraints

- **Same content and features, layout may change.** No new features and no new pages. Within a page the layout may change: headers get one alignment, lists and tables get one consistent pattern, the navigation may get a different pattern on a phone, and scores, ranks and the current round may get more emphasis.
- **In scope:** own design tokens (colour, type, spacing, radius, outline, shadow), fonts, a header with the app name and navigation, restyling every PrimeReact component the app uses (buttons, text inputs, tables, tags and the controls of the two create forms), the MDX prose on the rules pages, and the hover, focus, pressed, disabled, empty and error states of all of these.
- **Stack:** Next.js 14 (pages router), PrimeReact 10, CSS modules, a global stylesheet at `src/styles/globals.css`.
- **Must keep working:** score entry on a phone (two numeric inputs per match card), tables on narrow screens, the existing accessible names and `aria-current` on navigation, a visible keyboard focus indicator that is distinct from the resting outline.
- **Contrast:** WCAG AA for text, and for the outlines of inputs and buttons against their background.
- **Touch:** controls on a phone are at least 44px high.

## Taste signals

- Chunky and bright over arcade/retro, soft pastel or sports-TV parody.
- Playful over sporty, over neutral-and-tidy, and over Brainstud house style.
- Light over dark.
- Two sport accents on a neutral base, rather than one identical look, padel as the default colour, or a header that changes colour per section.
- Small touches (medals, light copy, a little motion) over styling alone and over illustrations.
