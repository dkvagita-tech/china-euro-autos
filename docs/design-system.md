# EuroChina Auto Group — Design System

Version 1.0 · August 2026 · Vanilla HTML/CSS/JS (no build step)

## 1. Principles

1. **Premium dark, glass-first.** The brand is luxury automotive — deep ink backgrounds, layered glassmorphism, restrained gold.
2. **Confidence through restraint.** One display serif, one grotesque, one mono. Two accent colors. Generous whitespace.
3. **Motion with purpose.** Entrance reveals, counter animations and the journey map exist to build a sense of process and trust — never decoration for its own sake.
4. **Performance is a feature.** All vendor libraries are vendored locally. No framework, no build step, no runtime dependencies beyond GSAP/Lottie/Three for the home page.

## 2. Design tokens (`assets/css/main.css` → `:root`)

| Token group | Example tokens |
|---|---|
| Color — ink | `--ink-0 #06070B`, `--ink-1 #0B0D14`, `--ink-2 #11141D` |
| Color — text | `--text-1 #F4F6F9`, `--text-2 #A9B2BF`, `--text-3 #6E7784` |
| Color — accent | `--gold #D8B25A`, `--gold-2 #F7E6AC`, `--cyan #59C4F5`, `--cyan-2 #8FD9FF`, `--green #3DDC97` |
| Color — surfaces | `--glass rgba(255,255,255,0.04)`, `--glass-2 rgba(255,255,255,0.07)`, `--line rgba(255,255,255,0.09)`, `--line-strong rgba(255,255,255,0.16)` |
| Gradients | `--grad-gold`, `--grad-cyan`, `--grad-text` (gold→cyan text clip) |
| Effects | `--glow-gold`, `--glow-cyan`, `--shadow-1/-2`, `--blur-card`, `--ease cubic-bezier(.22,.61,.36,1)` |
| Typography | `--font-display Playfair Display`, `--font-sans Manrope`, `--font-mono JetBrains Mono` |
| Spacing | `--space-1..10` (4px → 128px) |
| Radii | `--radius-sm 10 / md 16 / lg 24 / xl 36 / full 999` |
| Layout | `--container 1320px`, `--gutter 24px`, `--header-h 84px` |

**Do not** hardcode colors or spacing in pages — always reference tokens. Inline styles are only permitted for one-off layout nudges (flex-wrap, max-width).

## 3. Typography scale

| Role | Font | Size |
|---|---|---|
| Display title (hero/section) | Playfair Display 600–700 | `clamp(40px, 5.2vw, 76px)` |
| Section title | Playfair Display 600 | `clamp(30px, 3.6vw, 46px)` |
| Card title / feature-title | Manrope 700 | 21px |
| Body | Manrope 400–500 | 15–16px |
| Eyebrow / labels | JetBrains Mono | 11–12px, `letter-spacing .22em`, uppercase |
| Stats | Playfair Display 700 | `clamp(28px, 3.4vw, 40px)` |

## 4. Component inventory

Buttons (`btn`, `--gold/--ghost/--outline/--cyan/--light`, `--sm/--lg/--block`), glass cards (`glass-card`, `--pad`, `--lift`, `--pad-lg`), feature cards, category cards (`cat-card`), timeline, accordion (`acc-item/head/body`), tabs (`tab-btn`/`tab-panel`), quote cards, slider (`.slider`), pricing cards, wizard, forms (`field`/`form`), tables, tracking timeline, journey stage, globe, badge, chip, stat/stat-card, orb-badge, marquee, CTA banner, drawer, float-actions, conv-bar.

## 5. Patterns

- **Header:** fixed glass header, brand mark left, nav center, phone + Request Quote right. Mobile drawer with grouped accordion.
- **Page hero:** eyebrow breadcrumb, serif title with `.accent` gold-gradient word, lede, optional CTAs, aurora + grid backdrop.
- **Section head:** centered `.eyebrow` over `.section-title`, or left-aligned with `--left`.
- **Reveals:** `[data-reveal]` (up), `"left"`, `"right"`, `"zoom"`; GSAP-powered when available, IntersectionObserver fallback otherwise. Always gated by `prefers-reduced-motion`.
- **Icons:** single SVG sprite `assets/icons/icons.svg`, symbols prefixed `i-`, referenced via `<use href="assets/icons/icons.svg#i-name">`. 69 symbols.

## 6. Accessibility & motion safety

- Every decorative animation respects `prefers-reduced-motion` (globally killed in CSS, checked in JS).
- Keyboard-accessible dropdowns, drawer, accordions (aria-expanded), tabs (aria-selected/roles), forms (aria-invalid, visible errors).
- Focus visible styles on interactive elements; skip link target = `#top`.

## 7. Files

- `assets/css/main.css` — tokens + all components + responsive + reduced-motion
- `assets/js/main.js` — loader, header state, reveal, counters, accordion, tabs, slider, wizard, forms, ripple, tracking sim, Lottie
- `assets/js/layout.js` — shared header/footer injection + nav data
- `assets/js/journey.js` — scroll-scrubbed export map
- `assets/js/globe.js` — Three.js dot-globe with fallback
