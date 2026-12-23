# Design

Read this before you change a style, a component layout or a piece of copy.

## Direction

The app uses a quiet studio look built on this palette: Light Sea Green
`#00BFB2`, Stormy Teal `#1A5E63`, Teal `#028090`, Cream `#F0F3BD` and Fuchsia
Plum `#C64191`. Dark is the default theme, with slate black and dark slate gray
backgrounds, never green. A light theme with white or cream backgrounds and
dark slate text is always available. Use palette colours and accessible neutral
shades for surfaces. Do not add colours outside this palette family. The person
filling it may be older and may not read English well. Keep high contrast,
large text, large targets and one topic per screen. Aim for 7:1 body contrast
and never drop body or muted text below 4.5:1.

Keep the chrome quiet. The field labels carry the screen.

## Tokens

`assets/css/base.css` holds the palette and the type. Use the tokens. Do not add
a new colour.

- Themes: `:root` is dark. `:root[data-theme="light"]` overrides the tokens.
  Dark backgrounds and surfaces are slate black and dark slate gray. Light
  backgrounds and surfaces stay white or Cream `#F0F3BD`.
- Palette: `--palette-sea`, `--palette-stormy`, `--palette-teal`,
  `--palette-cream` and `--palette-plum` hold the five source colours.
- Accent paint: `--accent` is Light Sea Green in the dark theme and Stormy Teal
  in the light theme. It marks primary buttons, progress bars, focus outlines
  and the logo fill. Use `--on-accent` for text on accent fills.
- Accent text: `--accent-ink` is the accessible Light Sea Green or Stormy Teal
  shade for links, labels and icons on surfaces. Use `--accent-soft` for tinted
  backgrounds.
- Add actions: `--row-add-*` use Light Sea Green, never a warning red. The dark
  theme shows Light Sea Green text on a dark teal fill. The light theme uses a
  Light Sea Green fill with dark teal text.
- Warnings and deletes: use `--warn`, `--warn-soft` and `--danger-line`, shaded
  from Fuchsia Plum for accessible contrast in both themes.
- Text roles: `--ink`, `--ink-2`, `--muted`, `--faint`.
- Surface steps: `--paper`, `--bg`, `--surface-2`, `--surface-3`, `--line`,
  `--line-2`.
- Type: technical system sans for the interface (`--sans`), monospace
  (`--mono`) for numbers and metadata. The printed summary heading uses
  `--sans` too.
- Text scale is `--ts`. Every size is `calc(Npx * var(--ts))`.
- Contrast must meet WCAG AA: 4.5:1 for body text and 3:1 for controls and
  focus indicators in both themes.

## Rules

- Spacing sits on a 4px grid. Equal things get equal gaps.
- Buttons are only as wide as their label. No button spans the window or a
  panel. Full width is reserved for inputs, notes and list rows.
- Icons are one size: 18px. The info button uses 16px, the tiny row delete 12px.
- Radii: 10px for controls, 12px for cards, 16px for the menu panel.
- Labels use weight 600. Headings use the sans face with tight tracking.
- No hue gradients, glows, coloured shadows or uppercase tracked labels on
  screen. Uppercase small labels are only for the printed sheet.
- Motion is short and explains a change. Never animate width or height.
- Focus is always visible. Escape closes a popup. Focus moves into a popup and
  returns to its trigger.
- Grid fields use shared label, control and hint rows so controls line up across
  a row.
- Wizard page headers (`.wiz-page-head`) end with a separator line above the
  scrolling body.
- No emoji or unicode symbols as UI icons. Use line SVG icons from
  `assets/icons/`.

## Components

- One `.vue` file per job in `src/components/`.
- Use one component per job. Do not add a wrapper that only forwards props and
  events.
- Shared markup lives in `BlocksRenderer.vue`, not in two places.
- `FieldControl.vue` owns label, hint and tooltip. Do not repeat that markup.
- `WhoPanel.vue` owns the question after the start page. It uses two radio
  cards (`Myself`, `Someone else`) and the primary button stays disabled until
  one is chosen. Selected cards use `--accent` and `--accent-soft`.
- `BrandMark.vue` owns the tinted logo mask from `img/logo.svg` and the project
  name. The logo has a transparent background and uses `--accent`. Reuse it
  instead of repeating logo and name markup. Keep save status out of it. Hide
  the top-bar copy on the welcome screen, where the brand is already shown.
  In the top bar the brand is a button that returns to the start page.

## Icons

- Line icons live as SVG files in `assets/icons/`.
- `assets/css/icons.css` loads each one as a CSS mask. The colour comes from
  `background-color: currentColor`. An external SVG cannot inherit colour.
- Usage: `<span class="icon icon-info" aria-hidden="true"></span>`.
- To add one: put the SVG in `assets/icons/`, add an `.icon-name` rule with both
  `mask-image` and `-webkit-mask-image`, then use it.
- Do not put inline SVG in a template. Do not use emoji or text glyphs as icons.
- Keep them monochrome, 24x24 viewBox, stroke 1.5, round caps.

## Popups

- Contents is the content map: overall progress, milestones and chapter links.
  Keep data actions out of it.
- Settings is a separate popup from the top bar: backups, print options,
  shortcuts and delete. Keep the two separate.
- Example library is its own popup: blank reset and loadable example files.
- Popups use `width: min(960px, 100%)` so they stay readable on wide screens.
  Use the width: two-column settings and chapter grids, a milestone grid, and
  a two-column example grid with the blank reset card spanning both columns.
  Stack everything to one column at 720px and below.
- All close on Escape and when the backdrop is clicked.

## Copy and style

- Plain English, short sentences. The audience may not read English well.
- Sentence case for labels.
- No exclamation marks. No trailing period on a label or a button.
- Use Indian examples: ₹, Aadhaar, PPO, UPI. Keep them realistic.
- Keep comments useful. Explain why, not what.
- Prefer a small helper in `src/lib/` over logic in a component.
