# Theme System Guide

The site is dark by default and restyles entirely through **CSS custom
properties** — no component changes required. Content (`src/data/`) and
section layouts are independent of the active theme.

## How it works

### 1. Tokens — `src/css/design-tokens.css`

- A `:root` block mirrors the **emerald** palette (so the site is styled
  before any `data-theme` attribute exists).
- One `[data-theme="..."]` block per theme overrides the same variables:
  `emerald`, `matrix`, `dark-tech`, `amber`, `indigo`.
- Every color is a **space-separated RGB triple**, not a hex string:

  ```css
  --hex-void: 6 18 13;      /* #06120D */
  --hex-accent: 52 211 153; /* #34D399 */
  ```

  This lets Tailwind apply opacity: `rgb(var(--hex-accent) / 0.5)`.

Full token set each theme must define:

| Token | Role |
|---|---|
| `--hex-void` | Page background |
| `--hex-panel` | Header/panel surfaces, grid lines |
| `--hex-card` | Card surfaces |
| `--hex-fg` | Primary text |
| `--hex-mut` | Secondary text |
| `--hex-dim` | Tertiary/dim text, comments |
| `--hex-accent` | Primary accent |
| `--hex-accent-1` | Highlight accent (e.g. code-wall heads) |
| `--hex-hero` | Hero accent |
| `--hex-skill`, `--hex-exp`, `--hex-proj`, `--hex-cert`, `--hex-edu` | Per-section accents (language bars, highlights) |

### 2. Tailwind consumption — `tailwind.config.js`

Colors are registered as:

```js
accent: 'rgb(var(--hex-accent) / <alpha-value>)',
```

So utilities like `bg-void`, `text-mut`, `border-accent/40` automatically
track the active theme. Fonts (`sans` = Inter, `mono` = JetBrains Mono,
`heading` = Bricolage Grotesque Variable) and the `shadow-tech*` ring shadows
are theme-independent and defined here too.

### 3. Application and persistence — `src/lib/useTheme.jsx`

- `THEMES = ['emerald', 'matrix', 'dark-tech', 'amber', 'indigo']`
- `DEFAULT_THEME = 'emerald'`
- `STORAGE_KEY = 'portfolio-theme'`
- `setTheme(name)` writes `data-theme` on `<html>`, saves to
  `localStorage['portfolio-theme']`, and updates `<meta name="theme-color">`
  from the `VOID_RGB` map (one entry per theme).
- `index.html` runs a small inline script before first paint that applies the
  stored theme (or `emerald`), avoiding a flash of the wrong colors.
- `ThemeProvider` wraps the app in `src/main.jsx`; components call
  `useTheme()`.

### 4. UI entry points

- Navbar palette button opens a swatch menu (`ThemeSwitcher` in
  `src/components/layout/Navbar.jsx`, list duplicated in `THEME_OPTIONS`).
- Mobile navbar shows the swatches inline.
- Hotkey `t` cycles through `THEMES` (bound in `App.jsx`).

The hero `CodeWall` reads `--hex-accent` / `--hex-accent-1` via
`getComputedStyle` and re-reads them when `data-theme` mutates, so the canvas
recolors live.

## Adding a sixth theme (step by step)

Example: a `solar` theme.

1. **Define the palette** in `src/css/design-tokens.css`. Copy any existing
   `[data-theme]` block and edit the RGB triples — all 14 `--hex-*` tokens:

   ```css
   [data-theme="solar"] {
     --hex-void: 18 14 6;
     --hex-panel: 30 24 12;
     --hex-card: 38 31 18;
     --hex-fg: 250 244 230;
     --hex-mut: 200 188 160;
     --hex-dim: 140 128 100;
     --hex-accent: 255 180 60;
     --hex-accent-1: 255 214 130;
     --hex-hero: 255 180 60;
     --hex-skill: 255 140 80;
     --hex-exp: 255 200 90;
     --hex-proj: 255 214 130;
     --hex-cert: 200 230 120;
     --hex-edu: 120 220 200;
   }
   ```

2. **Register the name** — add `'solar'` to `THEMES` in
   `src/lib/useTheme.jsx`.

3. **Add its void color** — add `solar: '18,14,6'` (comma-separated) to the
   `VOID_RGB` map in the same file, so `theme-color` meta updates correctly.

4. **Add a navbar swatch** — append to `THEME_OPTIONS` in
   `src/components/layout/Navbar.jsx`:

   ```js
   { id: 'solar', label: 'Solar', swatch: 'rgb(255, 180, 60)' },
   ```

   (`THEME_OPTIONS` is a separate list from `THEMES` — both must be updated.)

5. **Verify** — `npm run dev`, open the palette menu, select the theme, then
   reload to confirm persistence. Press `t` to confirm it appears in the
   cycle order.

No changes are needed in `tailwind.config.js`, `src/data/`, or any section
component.

## Notes

- The `:root` block must keep matching emerald (or whatever
  `DEFAULT_THEME` becomes) — it is the pre-hydration default.
- `darkMode: 'class'` in `tailwind.config.js` is unused; themes switch via
  the `data-theme` attribute, not a class.
- Old light/comic/Minecraft themes are gone; do not reintroduce
  font or decor swaps — everything flows from these tokens.
