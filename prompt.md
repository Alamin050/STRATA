You are an expert Senior Frontend & GIS Software Engineer. Your task is to build **C-Sync (Consortium Asset Synchronization Platform)**, an enterprise-grade digital twin and asset transition dashboard designed for the **Renaissance Africa Energy** consortium (managing the 18 Oil Mining Leases acquired from Shell/SPDC across the Niger Delta).

Read the attached `PRD.md` carefully. We are building this application from scratch to a production-ready state suitable for deployment on Vercel.

### 1. Tech Stack & Strict Rules
- **Framework:** Next.js (App Router), TypeScript (Strict mode—no `any` types).
- **Styling:** Tailwind CSS using a custom "Renaissance Industrial Dark" theme Background: #031B26 (Ink Black)
Surface: #F0F2EF
Accent: #F59E0B (Golden Orange - for Gas/Energy)
Success: #11BA19 (Bright fern - for HSE/Safety)
- **State Management:** Zustand (`useAssetStore.ts`) to manage active asset selection, partner filtering, and UI drawer states.
- **Animations:** GSAP (`@gsap/react` and `gsap`) for SVG map interactions (panning/zooming/pulsing markers), staggered card entrances, and smooth numeric count-up transitions.
- **Data Fetching:** Axios configured with a mock service layer simulating real-time telemetry polling from local JSON/API routes.
- **Icons:** `lucide-react` for crisp industrial/telemetry iconography.

### 2. Core Functional Architecture to Build
1. **Universal Gatekeeper Login (`/login` & `/` redirect):**
   - Sleek industrial dark UI with subtle glassmorphism, high-contrast typography, and an offshore/energy aesthetic.
   - Simple partner access code/email validation (no complex auth backend) that routes the user into `/dashboard`.
2. **Command Center Layout (`/dashboard`):**
   - Top telemetry header displaying Consortium-wide aggregated metrics (Total Daily Production in BPD, Overall Transition Progress %, Consortium-wide HSE Incident-Free Days, and Average Gas Utilization Rate).
   - Interactive GIS Viewport taking center stage.
3. **Interactive Niger Delta SVG Map (`NigerDeltaMap.tsx`):**
   - Build a clean, detailed, stylized SVG map of Nigeria focusing on the Niger Delta coastline and oil-producing states, complete with a subtle coordinate grid overlay (GIS aesthetic).
   - Render interactive, clickable OML nodes/regions (e.g., OML 34, OML 40, OML 17, OML 28, OML 30, etc.) mapped dynamically from our mock dataset.
   - Use GSAP to animate pulsing status rings around active/transitioning OMLs and smoothly zoom/focus when an OML is clicked.
4. **Asset Deep-Dive Slide-Over Panel (`AssetDetailsPanel.tsx`):**
   - Triggered via Zustand when an OML is clicked on the map.
   - Animates smoothly into view using GSAP.
   - Displays specific OML telemetry: Lead Consortium Partner (ND Western, Aradel, First E&P, Waltersmith, Petrolin), Operational Status, **HSE Incident-Free Days**, **Gas Utilization Rate (%)**, **Daily Production (BPD)** (with GSAP number count-up animations), and a 4-stage Handover Milestone Tracker (*Legal Transfer -> Staff Integration -> Technical Audit -> Full Operational Control*).

### 3. Execution Plan (Step-by-Step)
Execute this build in clear phases. Confirm after each phase or proceed systematically:
- **Phase 1: Project Initialization & Dependencies:** Inspect the current directory. If Next.js isn't initialized, scaffold it with TypeScript, Tailwind CSS, and App Router, then install `zustand`, `axios`, `gsap`, `@gsap/react`, and `lucide-react`. Configure Tailwind colors and fonts.
- **Phase 2: Data Layer & State:** Create strict TypeScript interfaces (`types/oml.ts`), a rich, realistic dataset of at least 10–12 Niger Delta OMLs (`data/omlAssets.json`), an Axios service wrapper (`services/assetService.ts`), and the Zustand store (`store/useAssetStore.ts`).
- **Phase 3: UI Components & Login:** Build the `/login` page, global telemetry header, and reusable industrial UI cards.
- **Phase 4: Interactive GIS Map & Telemetry Drawer:** Build `NigerDeltaMap.tsx` and `AssetDetailsPanel.tsx` with full GSAP animations and responsive scaling.
- **Phase 5: Verification & Build Check:** Run `npm run build` (or `pnpm build`) to ensure zero TypeScript, ESLint, or Next.js build errors so it is 100% ready for Vercel deployment.

Start by inspecting the workspace and executing the phase 1 and create all the required files and folder structure
