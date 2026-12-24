# Portfolio — Design Specification

Personal portfolio for **Athul S — Associate Software Engineer**.
A dark terminal / oscilloscope aesthetic: near-black green-tinted surfaces,
emerald accents, monospace chrome, and an animated code-wall hero. Personality
without gimmick.

See `THEMES.md` for the token mechanism and how to switch palettes.

---

## 1. Theme (current: emerald)

Default theme **emerald**. All colors are CSS variables in
`src/css/design-tokens.css` — the `:root` block below, mirrored by an explicit
`[data-theme="emerald"]` block. Values are space-separated RGB triples
consumed by Tailwind as `rgb(var(--hex-*) / <alpha-value>)`.

### Color tokens (`:root` / emerald)

| Token | RGB | Hex | Use |
|---|---|---|---|
| `--hex-void` | `6 18 13` | `#06120D` | Page background |
| `--hex-panel` | `10 26 19` | `#0A1A13` | Navbar/panel surfaces, grid lines |
| `--hex-card` | `14 33 26` | `#0E211A` | Cards, tiles |
| `--hex-fg` | `232 240 234` | `#E8F0EA` | Primary text |
| `--hex-mut` | `145 163 151` | `#91A397` | Secondary text |
| `--hex-dim` | `124 145 131` | `#7C9183` | Tertiary text, code comments |
| `--hex-accent` | `52 211 153` | `#34D399` | Primary accent (CTAs, focus, highlights) |
| `--hex-accent-1` | `110 231 160` | `#6EE7A0` | Highlight accent (code-wall heads, strings) |
| `--hex-hero` | `110 231 160` | `#6EE7A0` | Hero accent |
| `--hex-skill` | `16 185 129` | `#10B981` | Skills / language bars |
| `--hex-exp` | `45 212 191` | `#2DD4BF` | Experience accent |
| `--hex-proj` | `52 211 153` | `#34D399` | Projects accent |
| `--hex-cert` | `110 231 160` | `#6EE7A0` | Certifications accent |
| `--hex-edu` | `167 243 208` | `#A7F3D0` | Education accent |

Surfaces use thin `border-white/10` hairlines and ring-style shadows
(`shadow-tech-sm` / `shadow-tech` / `shadow-tech-lg` in `tailwind.config.js`:
`0 0 0 1px rgba(255,255,255,.06–.1)`), not drop shadows. Accents also drive
`:selection`, `:focus-visible` rings, and `::after` underlines on nav links.

### Typography

Loaded **self-hosted via @fontsource** in `src/main.jsx` — no Google Fonts.
`tailwind.config.js` registers three families:

| Role | Font | Tailwind | Notes |
|---|---|---|---|
| Headings | **Bricolage Grotesque Variable** | `font-heading` | Section titles, hero name, project titles. Bold, tight tracking. |
| Body | **Inter** (400/600/700) | `font-sans` | Default body text. |
| Code / chrome | **JetBrains Mono** (400/600/700) | `font-mono` | Labels, nav, tags, keys, `//` and `::` prefixes, kbd, code wall. |

Uppercase mono micro-labels with wide tracking (`text-[10–11px]
uppercase tracking-widest`) are the dominant label style.

### Signature motifs

- **Code wall** — `src/components/ui/CodeWall.jsx`, a canvas of falling
  code-character streams behind the Hero, tinted with `--hex-accent` /
  `--hex-accent-1`, source text from `src/data/codeWallSnippets.js`.
  Reads theme colors live; static single draw under reduced motion.
- **Terminal chrome** — `//` and `::` prefixes, `// NN.section` headings
  (`SectionHeading.jsx`), `_` / `.` name treatments (`ATHUL_S_01`), window
  dot rows (Skills GitHub panel, shortcut-help dialog), `boot.config` key/value
  card in About.
- **Generated project SVGs** — `src/components/ui/ProjectVisual.jsx` renders
  deterministic inline SVGs per project id (spectrogram, federated diagram,
  anomaly plot, dashboard; lattice fallback) from a seeded PRNG — no image
  assets.
- **Grid / scanline utilities** — `src/index.css` defines `.monitor` (61px
  background grid), `.monitor-scanline` (scrolling scanline animation), and
  `.grid-row` (32px grid) for use as section textures.
- **Section rhythm** — every section is a full-width band with
  `border-t border-white/10` and alternating `bg-void` / `bg-panel` tints.

### Motion

Framer Motion, kept subtle and gated by `useReducedMotion()` /
`prefers-reduced-motion`:

- Scroll reveals: fade + ~10px rise, staggered (`Reveal.jsx`).
- Hero entrance: staggered fade + 20px rise.
- CSS pulses (status dots, theme dots) and the scanline animation are
  disabled under `prefers-reduced-motion: reduce`.
- Smooth scrolling is disabled under reduced motion (`index.css`).

---

## 2. Layout & sections

Single page, smooth-scroll anchors, sticky translucent navbar with
active-section highlighting (`useActiveSection`, IntersectionObserver).

```
Navbar → Hero(#home) → About(01) → Skills(02) → Experience(03)
       → Projects(04) → Education(05) → Certifications(06) → Contact(07) → Footer
```

- **Hero** — full-bleed code wall with void scrim + bottom fade; mono kicker
  with blinking block cursor; large `font-heading` name; tagline; CTAs
  (View Projects, Resume download, GitHub, LinkedIn). Min-height 70vh.
- **About (01)** — two-column: mono bio + focus tags, `boot.config` panel.
- **Skills (02)** — skill-group tiles plus a GitHub panel rendering live
  snapshot data from `src/data/github-stats.json` (repo counts, language
  bars colored by the `--hex-*` section tokens).
- **Experience (03)** — vertical timeline with square accent nodes; current
  role badged.
- **Projects (04)** — cards with generated SVG visual, `PROJECT_NN` label,
  title, blurb, tech tags, optional repo/demo links (rendered only when set).
- **Education (05)** / **Certifications (06)** — data-driven lists.
- **Contact (07)** — email CTA + social links in a panel.
- **Footer** — mono signature, socials, copyright line.

Sections after Hero are lazy-loaded (`React.lazy` + Suspense) in `App.jsx`.
Layout is wrapped in `Container`; all copy comes from `src/data/`.

### Keyboard shortcuts

`1`–`6` jump to the six `siteConfig.nav` sections (Home, About, Skills,
Experience, Projects, Contact) · `t` cycles theme · `?` toggles
`ShortcutsHelp` · `Esc` closes. Ignored while typing in inputs
(`useHotkeys.js`).

---

## 3. Accessibility

- Skip-to-content link; semantic `header`/`main`/`section`/`footer`.
- Visible `:focus-visible` ring (2px accent, offset) on all interactive
  elements.
- `aria-current` on the active nav link; `aria-expanded`/`aria-haspopup` on
  menus; theme swatches expose `aria-pressed`/`aria-checked`.
- Shortcut help is an `aria-modal` dialog with a labeled close button.
- Decorative layers (code wall, SVGs, timeline rules) are `aria-hidden`.
- Real text throughout — no font-based decoration that screen readers miss.
- Contrast: `#E8F0EA` on `#06120D` far exceeds WCAG AA; `#91A397` body
  secondary text also passes AA on void/panel/card.
- All animation respects `prefers-reduced-motion`.

---

## 4. Links & data

- `src/data/siteConfig.js` — `links.github`, `links.linkedin`, `links.resume`
  (currently a Google Drive direct-download URL). Empty links render disabled
  "coming soon" controls instead of broken anchors.
- Project `repo`/`demo` URLs in `src/data/projects.js`; empty ones are hidden.
- GitHub stats snapshot: `src/data/github-stats.json`, refreshed by
  `scripts/fetch-github.mjs` during CI deploy.
- `public/og.png` is generated by `scripts/generate-og.mjs` and referenced by
  the social meta tags in `index.html`.

To change the palette or add a theme, see `THEMES.md`.
