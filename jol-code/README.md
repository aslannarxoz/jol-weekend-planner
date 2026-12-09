# Jol: weekend trip planner (Stage 7, design to code)

A plain HTML, CSS and JavaScript version of the Jol Figma prototype. There is no framework and no build step.

## How to run
Open `index.html` in a browser. For the best result, use the VS Code extension "Live Server" and click **Go Live**.

## Files
| File | What it does |
|---|---|
| `css/tokens.css` | Design tokens. Every Figma variable from "Jol Tokens" becomes a CSS variable, for example `color/brand` becomes `--color-brand`. |
| `css/styles.css` | Components: navbar, buttons with their 4 states, cards, chips, inputs, toasts, modal and trip card. Layout uses Flexbox and Grid. It also holds the breakpoints. |
| `js/data.js` | The 6 destinations. This is the same data as the Figma "Destination" collection, where each mode is one object. |
| `js/app.js` | Logic: navbar for guest or signed-in users, filters, planner, saving with login, and My Trips. |
| `index.html`, `explore.html`, `details.html`, `planner.html`, `my-trips.html` | One file per screen in Figma. |

## How the Figma prototype maps to code
| Figma (Stage 6) | Code (Stage 7) |
|---|---|
| Variable `isLoggedIn` | `localStorage "jol.loggedIn"`, read and written by `isLoggedIn()` and `setLoggedIn()` |
| Variable `isTripSaved` plus the Trip Card | `localStorage "jol.trip"`, read and written by `getSavedTrip()`, `saveTrip()` and `deleteTrip()` |
| Collection "Destination" (6 modes) | the `DESTINATIONS` array and `details.html?id=kolsai` |
| Explore cards use "Set variable mode", then navigate | each card is a link to `details.html?id=...` |
| Trip Length Selector (`tripDays`, `showDay2`, `showDay3`) | `.segmented` buttons, with `d.plan.slice(0, days)` |
| Save button **Conditional**: if `isLoggedIn` it saves, otherwise it opens the Log in overlay | `if (isLoggedIn()) save(); else openLogin(save);` |
| Overlays Log in / Delete trip | the native `<dialog>` element with `showModal()` |
| "Log in — Error" frame | email check `/^[^@\s]+@[^@\s]+\.[^@\s]+$/` and the `.input.error` class |
| "Trip Planner — No date selected" frame | Save is disabled (`saveButton.disabled`) and a warning toast shows |
| "Explore — No results" frame | `#no-results` empty state and **Reset filters** |

## Responsive
- Desktop (1440): 3 cards per row, two columns in Details and Planner.
- Tablet (1024 and below): 2 cards per row, one column.
- Mobile (600 and below): 1 card per row, nav links on their own row, smaller headings.

Checked in Chrome at 1440, 768 and 375 px. The page never scrolls sideways.

## Tested flow
Landing, then Explore (filter Desert gives 2 results, search "zzz" shows the empty state, Reset brings back 6), then Kolsai Lakes, then Plan this trip. With no date, Save is disabled and a warning shows. Then choose Sat 12 Dec and 3 days, and press Save as a guest. The Log in modal opens. A wrong email shows the error, and a correct email logs in. My Trips then shows the trip, and Delete with confirmation brings back the empty state.

## Accessibility
- Buttons and links are real `<button>` and `<a>` elements, so the keyboard works.
- `:focus-visible` shows an outline.
- The modal uses `<dialog>`, so Esc closes it.
- All colors come from the same tokens as the UI Kit.
