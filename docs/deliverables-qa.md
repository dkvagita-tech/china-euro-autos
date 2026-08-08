# EuroChina Auto Group — Deliverables & Quality

## 1. Pricing model (displayed on site)

| Service | Basis |
|---|---|
| Vehicle sourcing & procurement | 3% of vehicle value, min €800 — search/matching free |
| Export & logistics (Ro-Ro / container) | Quoted per shipment, itemized (freight, insurance, port) |
| Import assistance (customs, duty, VAT, brokerage) | Itemized estimate before shipment; brokerage €120–350 |
| Homologation support (EU COC / Einzelgenehmigung) | €600–€3,500 per model depending on complexity |
| Wedding packages | The Romance €649 · The Grandeur €1,190 (featured) · The Legacy €1,790 |
| Executive chauffeur | €69/hr (City), €89/hr (Executive), €119/hr (VIP fleet) |

Note: pricing is illustrative; a sales manager confirms exact quotes in writing.

## 2. QA plan

- [x] All 27 served paths return HTTP 200 via local server (incl. CSS, JS, sprite, robots, sitemap)
- [x] `node --check` passes on all four JS files
- [x] Internal link + anchor audit — zero broken links/hashes
- [x] Icon audit — every `icons.svg#i-*` reference resolves to a defined symbol (69 symbols)
- [x] Class audit — every class used in HTML is styled in CSS
- [x] Tag-balance audit (div/section/main) — clean
- [x] Nav `data-active` mapping verified against layout.js keys
- Remaining on QA: cross-browser pass (Chromium, Firefox, Safari), Lighthouse sweep, viewport 360/768/1440 screenshot review, 320px+ touch targets.

## 3. Accessibility checklist

- Semantic landmarks (header/main/footer), single `h1` per page
- ARIA on dropdowns, drawer, accordions, tabs, forms; `aria-invalid` + visible `.field__error`
- Focus styles preserved; skip target `#top`
- `prefers-reduced-motion` honored globally
- Color contrast: text-2 on ink ≈ 7:1 (AA); gold on ink verified for large text
- Alt/aria-label on all icons and decorative art

## 4. SEO

- Unique titles + meta descriptions + canonical per page
- `robots.txt` + `sitemap.xml` at root; legal pages `noindex`
- Semantic headings; breadcrumbs on interior pages
- Open Graph title/description on key pages
- JSON-LD structured data recommended next (Organization + Service) — pending

## 5. Performance budget

- CSS: ~50 KB single file · JS core: main.js (~24 KB) + layout.js (~6 KB)
- Vendor libs loaded only where used: GSAP+ScrollTrigger (home), Lottie (home), Three.js (globe) — 670 KB Three is the heaviest; acceptable for a marketing page, could be code-split later
- All vendor files vendored locally — zero third-party runtime requests
- Google Fonts via CDN with `display=swap`; `preconnect` hints
- Next: image compression policy, `loading="lazy"` for below-fold media, cache headers, Brotli via hosting

## 6. CRO levers (already implemented)

3-step wizard, featured pricing card, sticky conv-bar + WhatsApp/call float, fake-form with instant success state, email capture in footer + Insights page, response-time promises ("24h quotes", "< 30 min WhatsApp").

## 7. Roadmap

1. **Post-launch:** real form endpoints (backend), newsletter provider, analytics + consent banner
2. **Commerce:** live stock feed with search/filter, per-VIN condition reports
3. **Trust:** verified-reviews widget, case-study articles, photography on hero (currently premium CSS/SVG art)
4. **Ops:** booking calendar for wedding/chauffeur, shipment webhook → live tracking map
5. **Scale:** swap Three globe for WebGL2 progressive enhancement, PWA manifest + offline shell
