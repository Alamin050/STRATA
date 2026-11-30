You are an expert Senior Frontend Architect & Industrial UI/UX Engineer. We are executing a major brand, design-system, and architectural overhaul of this application.

**CRITICAL FIRST STEP — VISUAL REFERENCE INSPECTION:**
Before writing code, inspect all visual reference files inside `/reference` (specifically `5463444a24d8bc57f8ae85abbce0cbc1.webp`, `image_46247e.jpg`, and `image_90cf15.png`). Treat the architectural layout, proportions, diagonal/chamfered shape cutouts, 1px hairline grids, typography hierarchy, and `#E64A2E` Signal Vermilion color palette from the reference screenshots as your exact visual specification.

---

### 1. Core Objectives & Brand System
1. **Rebrand from "C-Sync" to "STRATA":**
   - Update all brand names, metadata, titles, and copy across the codebase from `C-Sync` to **STRATA** (Subsurface & Consortium Asset Telemetry Platform for Renaissance Africa Energy).
   - **Typographic Logo (`Fauna` Local Font):** Inspect the `/fonts` (or `/public/fonts`) directory for the `Fauna` font file(s). Load it using `next/font/local` as `--font-fauna`. Build a reusable `<StrataLogo />` component that renders the wordmark **"STRATA"** in the custom `Fauna` font (tight tracking, bold futuristic industrial styling, paired with a minimal geometric strata-layer SVG glyph if appropriate) — **do not** use a PNG logo. Also use an oversized `Fauna` "S" or "STRATA" emblem in the Signal Vermilion footer (mirroring the oversized "G" in the reference footer).
2. **Brutalist Industrial Grid Design System:**
   - **Color Palette:** Replace the current amber accent (`#F59E0B`) everywhere with **Signal Vermilion / Industrial Orange (`#E64A2E`)**. Use stark architectural contrast: `#F4F4F2` (Off-White Concrete) for light sections, `#141414` (Carbon Steel) for dark sections, `#D1D1CE` / `#2A2A2A` for 1px architectural grid lines, and `#10B981` strictly for operational/HSE positive indicators.
   - **Typography (`layout.tsx`):**
     - **Brand Logo:** `Fauna` (local font).
     - **Display / Section Headings:** `Chakra Petch` or `Space Grotesk` (all-caps, tight tracking `-0.02em`, geometric technical industrial feel matching the reference headings).
     - **Body / Telemetry / Metadata:** `JetBrains Mono` for crisp engineering labels, coordinates (`NIGER DELTA // 5.317° N`), and technical descriptions.
   - **Exact Shape Cutouts & Chamfered Geometry:** Study the hero and section cutouts in `/reference`. Build custom CSS `clip-path` utilities (`.hero-vermilion-cutout`, `.chamfer-card`, `.chamfer-btn`, `.notched-panel`) that replicate the exact 45-degree notched corners, stepped polygon cutouts, and overlapping architectural planes seen in the reference layout.
3. **Smooth Scrolling & Motion (`Lenis` + `GSAP ScrollTrigger`):**
   - Install `lenis` (`npm install lenis` or `pnpm add lenis`).
   - Create a global `<SmoothScrollProvider>` wrapping the app that initializes **Lenis** smooth scrolling and synchronizes its `raf` loop cleanly with `gsap` and `ScrollTrigger` (`lenis.on('scroll', ScrollTrigger.update)`).
   - Implement scroll-driven animations across the landing page: parallax depth on the monochrome hero image, scroll-triggered reveal of the `#E64A2E` diagonal hero block, numeric count-ups on the KPI cards, staggered entrance of the 4 capability cards, and smooth accordion/carousel transitions.
4. **Routing Architecture:**
   - `/` -> **Public-Facing Landing Page** (new).
   - `/login` -> **Partner Gatekeeper Portal** (restyled to match the new system).
   - `/dashboard` -> **STRATA Command Center** (existing dashboard restyled to match the new system).

---

### 2. Public Landing Page Specification (`/`) — Match Reference Layout
Replicate the 7-band architectural layout from `/reference` adapted for **STRATA** & **Renaissance Africa Energy**:

1. **Top Navigation Bar (Overlaid on Hero Grid):**
   - Left: Oversized bold `<StrataLogo />` in `#E64A2E` Signal Vermilion (mirroring the bold top-left emblem placement in the reference).
   - Right: Crisp architectural rectangular/chamfered buttons aligned to the 1px grid: `MENU` (in `#E64A2E` with two horizontal bars—opens a full-screen industrial navigation drawer) and `PARTNER LOGIN ->` (white/concrete button routing to `/login`), plus quick access to `COMMAND CENTER ->` (`/dashboard`).
2. **Hero Section (Exact Reference Cutout Architecture):**
   - **Upper/Left Architectural Visual:** High-contrast monochrome/grayscale industrial photograph of an offshore oil & gas platform / subsea infrastructure overlaid with faint 1px white/gray architectural grid crosshairs.
   - **Right Overlapping Signal Vermilion (`#E64A2E`) Polygon Cutout:** Match the exact diagonal top-left slant and bottom-left stepped notch of the orange block in `/reference`. Inside this `#E64A2E` block, display top metadata (`NIGER DELTA, NG` / `EST. 2026`) and monospace operational copy explaining how every OML runs on one unified telemetry system.
   - **Lower-Left Off-White (`#F4F4F2`) Headline Block:** Massive all-caps display headline: **"PRECISION TELEMETRY. UNIFIED CONSORTIUM."** with bottom-left monospace summary text and index tags (`VOL` / `01-A`) sitting flush above the dark section transition.
3. **Consortium Scale Metrics Band (Dark `#141414` Section with Stepped Cutout):**
   - Replicate the exact asymmetric split from `/reference`:
   - Left 2x2 grid of `#E64A2E` chamfered metric cards with GSAP ScrollTrigger count-up animations:
     - `18` — *Oil Mining Leases (OMLs)*
     - `436K+` — *Daily Barrels Monitored (BPD)*
     - `84.1%` — *Consortium Gas Utilization*
     - `5` — *Unified Partner Operators*
   - Right large `#D4D4D2` concrete panel with bottom-right chamfered corner: **"UPSTREAM INTELLIGENCE BACKED BY PRECISION."** and monospace copy detailing single-source-of-truth synchronization across ND Western, Aradel, First E&P, Waltersmith, and Petrolin.
4. **Core Capabilities Grid ("BUILT TO SUPPORT EVERY STAGE OF ASSET TRANSITION."):**
   - Sticky left header column on `#F4F4F2` concrete background + 2x2 grid of chamfered cards on the right (Card `001` highlighted in `#E64A2E`, Cards `002–004` in `#181818` dark carbon with custom crisp 1px geometric vector line-art SVGs and bottom dark chamfered caption footers matching the reference):
     - `001 // REAL-TIME OML TELEMETRY`
     - `002 // CONSORTIUM SYNCHRONIZATION`
     - `003 // GAS UTILIZATION & ESG`
     - `004 // HSE & INTEGRITY AUDITS`
5. **Operating Principles Accordion ("EVERY ASSET GUIDED BY PROVEN PRINCIPLES."):**
   - Left display headline + Right interactive accordion list separated by 1px horizontal rules (`01. ZERO-INCIDENT HSE FIRST`, `02. DATA INTEGRITY & AUDITABILITY`, `03. RAPID HANDOVER EXECUTION`, `04. INDIGENOUS ENERGY LEADERSHIP`). Active item reveals monochrome field imagery (e.g., field engineer in safety helmet) with a bottom-right chamfered cutout.
6. **Strategic Asset Showcase Carousel ("INFRASTRUCTURE BUILT TO PERFORM FOR DECADES."):**
   - Horizontal scrollable/interactive cards with category tags (`OFFSHORE`, `ONSHORE`, `GAS PLANT`), monochrome industrial photography, bottom-right chamfered cutout with `#E64A2E` `+` inspect button, and square left/right arrow controls below.
7. **Pre-Footer CTA & Signal Vermilion Footer:**
   - Dark architectural grid banner: **"OPERATE WITH AN INDUSTRIALIZED AND DIGITAL SYSTEM"** with `ACCESS COMMAND CENTER ->` `#E64A2E` button.
   - Bold `#E64A2E` full-width footer featuring an oversized carbon-black `STRATA` (`Fauna` font) emblem/monogram in the bottom-left, stacked uppercase navigation links (`CAPABILITIES`, `OML NETWORK`, `GOVERNANCE`, `CONSORTIUM`, `PARTNER PORTAL`), social links, and bottom legal bar (`© 2026 STRATA // RENAISSANCE AFRICA ENERGY CONSORTIUM`).

---

### 3. Dashboard (`/dashboard`) & Login (`/login`) Alignment
- Replace the top-left `C-Sync` logo in `/dashboard` and `/login` with the new `<StrataLogo />` (`Fauna` font) + `/ Renaissance Africa Energy`.
- Replace all `#F59E0B` amber accents (Gas Utilization metric, "Transitioning" map nodes, badges, active borders) with `#E64A2E` Signal Vermilion.
- Apply the display font (`Chakra Petch` / `Space Grotesk`) to page titles, KPI numbers, and section headers, and `JetBrains Mono` to coordinates, timestamps, and OML identifiers.
- Apply subtle chamfered corner treatments and crisp `1px` grid borders to KPI cards, the Niger Delta map container, and the Lease Directory drawer while preserving all existing Zustand state, Axios data fetching, interactive SVG map nodes, and GSAP animations.

---

### 4. Execution Steps
1. Inspect `/reference`, `/fonts` (or `/public/fonts`), `package.json`, and existing `src/` files.
2. Install `lenis` and configure `Fauna` (`next/font/local`), `Chakra Petch`/`Space Grotesk`, and `JetBrains Mono` in `layout.tsx`.
3. Update Tailwind theme tokens (`#E64A2E`, `#141414`, `#F4F4F2`) and build exact CSS `clip-path` cutout classes in `globals.css`.
4. Build `<SmoothScrollProvider>` (Lenis + GSAP ScrollTrigger sync) and `<StrataLogo />`.
5. Build all modular Landing Page sections under `src/components/landing/` and assemble `src/app/page.tsx` using high-contrast grayscale oil & gas imagery (configure `next.config.*` if using external Unsplash industrial URLs so zero images break).
6. Rebrand and restyle `/login` and `/dashboard` to match the STRATA Signal Vermilion industrial design system.
7. Run `npm run build` (or `pnpm build`) to ensure zero TypeScript, lint, or build errors.

Start by inspecting `/reference`, the fonts directory, and `package.json`.