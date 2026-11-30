PRD: C-Sync (Consortium Asset Synchronization Platform)
1. Project Vision
C-Sync is a high-performance digital twin dashboard built to manage the transition of the 18 Oil Mining Leases (OMLs) acquired by the Renaissance Consortium. It provides a "Single Source of Truth" for five corporate partners to monitor production, safety (HSE), and sustainability metrics via a geographical interface.

2. Technical Stack (The "Power" Stack)
Framework: Next.js 15 (App Router) for optimized performance and routing.
Language: TypeScript (Strict Mode) for type-safety in high-stakes energy data.
Styling: Tailwind CSS (Custom Theme: Renaissance Industrial Dark).
State Management: Zustand (Lightweight, high-speed store for asset selection).
Animations: GSAP (For the SVG map interactions and data counting).
Data Fetching: Axios (Simulating real-time API polling).
Deployment: Vercel (Production-grade hosting).
3. Core Features & Requirements
A. The "Gatekeeper" (Login Experience)
Requirement: A single, high-fidelity entry point for all consortium partners.
Visuals: Dark overlay on a cinematic background of an offshore rig.
Function: Simple form validation (Email/Access Code) leading to the global dashboard.
B. The "Command Center" (Interactive SVG Map)
Requirement: A custom-coded SVG map of the Niger Delta region.
Interactive Elements:
Hover states for OML regions.
"Pulse" animations (GSAP) on high-priority assets.
Click-to-Select: Clicking an OML updates the global Zustand state.
GIS Simulation: The map should look like a specialized Geographic Information System used by engineers.
C. The "Metric Intelligence" Panel
Requirement: Display real-time KPIs for the selected OML.
Key Metrics:
HSE Incident-Free Days: (The #1 Industry Priority).
Gas Utilization Rate: (Sustainability/Environmental metric).
Daily Production (BPD): (Economic metric).
UX: When a user clicks a map region, the numbers should "count up" quickly using GSAP to give a feel of live data processing.
4. User Flow
Auth: User enters the portal via the Login Screen.
Overview: User lands on the Niger Delta Map view showing a "Global Health" summary.
Discovery: User hovers over OML 34, OML 40, etc. (Map highlights).
Deep Dive: User clicks OML 34.
Action: Zustand updates selectedAsset.
Action: Side panel slides in (GSAP).
Action: Metrics update via Axios mock fetch.
Exit: User can clear selection to return to the global view.
5. UI/UX Design System
Palette:
Background: #031B26 (Ink Black)
Surface: #F0F2EF
Accent: #F59E0B (Golden Orange - for Gas/Energy)
Success: #11BA19 (Bright fern - for HSE/Safety)
Typography: Plus Jakarta sans & Manrope  (Modern, clean, tech-focused).
6. Implementation & Deployment Roadmap
Phase 1: Setup & Mocking (Day 1)
Initialize Next.js with TypeScript and Tailwind.
Create a data/assets.json containing coordinates, OML IDs, and mock metrics.
Define the OMLAsset interface in TypeScript.
Phase 2: The Core Components (Day 2-3)
Map: Build the SVG component. Assign IDs to paths that match the JSON data.
State: Set up the Zustand store to handle selectedAsset.
Login: Build the landing page UI.
Phase 3: Animation & Polishing (Day 4)
Integrate GSAP for map zooming and number transitions.
Responsive check: Ensure the map scales on mobile/tablet.
Phase 4: Deployment (Day 5)
Push to GitHub.
Connect to Vercel.
Configure OpenGraph images (so when you share the link on LinkedIn/Email, a professional preview of the dashboard shows up).
7. Success Criteria
The app loads in under 2 seconds.
Clicking an OML on the map updates the dashboard without a page refresh.
The UI feels "Expensive"—utilizing subtle shadows, smooth transitions, and professional industrial terminology.

Note: I have the fonts downloaded on my machine incase you can’t download them, Just leave a spot for me to import it properly once. 
