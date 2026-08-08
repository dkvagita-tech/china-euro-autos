# EuroChina Auto Group — UX Research, Personas & IA

## 1. Personas

**P1 — "Klaus the Dealer" (Primary commercial)**
Independent vehicle dealer / importer in Germany. Imports 5–30 vehicles/quarter to resell. Needs transparent landed costs, reliable timelines, valid homologation pathways, and a partner who answers fast. Fluent with Ro-Ro/container, knows customs. Primary goal: *repeatable, low-risk vehicle supply*. Conversions: Request Quote wizard, Export Process page, Fleet page, Shipment Tracking.

**P2 — "Sofia the Fleet Buyer" (Corporate)**
Operations lead at a hotel/chauffeur/limo operator. Buys 3–8 luxury cars/year for chauffeured service; also hires our chauffeur fleet for overflow. Cares about condition reports, warranty/after-sales, and predictable delivery. Conversions: Luxury Fleet, Executive Chauffeur, Request Quote, Contact.

**P3 — "Lena & Tom" (Wedding couple)**
High-intent but low knowledge. Search "luxury car rental wedding Germany". Need reassurance, beautiful presentation, simple booking, price transparency. Conversions: Wedding Rental (packages), Contact/WhatsApp.

**P4 — "Elena the Single EV Buyer" (Retail enthusiast)**
Wants a Chinese EV not sold locally (e.g. Xiaomi SU7). Research-driven; afraid of scams and hidden fees. Needs proof of process, inspection transparency, fixed pricing. Conversions: Vehicle Sourcing → Request Quote → FAQ → Testimonials.

## 2. User journeys (primary)

**Dealer import (P1):**
Discover (Fleet/Sourcing) → verify legitimacy (About, Testimonials, Import Assistance) → estimate (Request Quote wizard) → commit (deposit terms in FAQ/Terms) → track (Shipment Tracking) → reorder (quote CTA).

**Wedding (P3):**
Search → Wedding Rental page (hero emotes) → packages (The Grandeur) → fleet/availability → WhatsApp/contact → booking.

**Retail EV (P4):**
Search "import Chinese EV Germany" → blog/FAQ (costs, homologation) → Vehicle Sourcing (fees transparency) → quote wizard → trust checkpoint (testimonials, 172-point inspection) → convert.

## 3. Information architecture

Flat structure, all pages at root for predictable deep-linking.

- **Commercial:** Services (hub) → Vehicle Sourcing → Export & Logistics (Export Process) → Import Assistance → Shipment Tracking → Request Quote
- **Luxury services:** Luxury Fleet → Wedding Rental → Executive Chauffeur
- **Trust:** About → Testimonials → FAQ
- **Support:** Contact → Privacy → Terms → 404
- **Content:** Insights (blog)

Navigation highlights via `data-active` matching either the top-level key (`home`, `fleet`, `about`, `blog`, `contact`) or a Services child href (`services.html`, `vehicle-sourcing.html`, `export-process.html`, `import-assistance.html`, `wedding-rental.html`, `executive-chauffeur.html`, `shipment-tracking.html`) so the Services dropdown stays open on its children.

## 4. Key conversion paths (CRO notes)

- Request Quote is a 3-step wizard: **vehicle → destination → contact**; only the current step is validated, reducing abandonment.
- Pricing is shown twice (home + services) with `MOST REQUESTED` anchoring; prices are per-band (not per-model) to avoid being "wrong" and trigger enquiries.
- Trust cues repeated: 172-point inspection, 2,400+ reviews, insured transit, "fixed price before deposit".
- Every page ends in a CTA banner with a single primary action.

## 5. Sitemap (16 pages + legal + ops)

index · about · services · export-process · import-assistance · vehicle-sourcing · luxury-fleet · wedding-rental · executive-chauffeur · testimonials · faq · contact · request-quote · shipment-tracking · blog · privacy-policy · terms · 404 · robots.txt · sitemap.xml
