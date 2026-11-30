# STRATA

**Subsurface & Consortium Asset Telemetry Platform — Renaissance Africa Energy**

STRATA is an interactive GIS and asset synchronization web platform built around the transition of onshore and shallow-water Oil Mining Leases (OMLs) in the Niger Delta following the Renaissance Africa Energy consortium's $2.4B acquisition of Shell's SPDC assets. It pairs a public-facing editorial landing experience with a partner gatekeeper flow and an interactive command center for inspecting lease telemetry across consortium operators (ND Western, Aradel, First E&P, Waltersmith, and Petrolin).

---

## Why I Built This

Most oil and gas monitoring tools look like legacy spreadsheets with a dark coat of paint, and generic SaaS templates rarely reflect the realities of multi-partner upstream operations. I wanted to build something that:

- Reflects the actual operational context of the **Renaissance consortium**—tracking handover progress, daily production (`bpd`), **HSE incident-free days**, and **gas utilization rates** across Niger Delta leases.
- Uses an **interactive SVG map of the Niger Delta** so clicking an OML node surfaces its operational state and milestones without leaving the basin view.
- Combines a **brutalist industrial UI** (45° chamfered/notched geometry, 1px architectural grid lines, Signal Vermilion `#E64A2E` accents, `Fauna` wordmark typography, and monospace telemetry) with smooth motion via **GSAP** and **Lenis**.

---

## Key Features

- **Public Landing Experience (`/`)**: Introduces STRATA's scope across the Niger Delta OML portfolio, consortium scale metrics, transition capabilities, operating principles, and asset categories with Lenis smooth scrolling and GSAP ScrollTrigger motion.
- **Partner Gatekeeper (`/login`)**: Clean entry point into the consortium workspace.
- **STRATA Command Center (`/dashboard`)**:
  - **Aggregated Telemetry Header**: Tracks consortium daily production, transition progress, HSE incident-free streak, and average gas utilization.
  - **Interactive Niger Delta Basin Map**: Pan/zoom-capable SVG map with interactive OML markers, status indicators (`Operational`, `Transitioning`, `Audit pending`), partner/status filtering, and GSAP animations.
  - **Lease Directory & Asset Details**: Searchable OML list paired with detailed inspection for selected leases and handover milestones.

---

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + custom CSS clip-path chamfer utilities & 1px grid rules
- **Typography**: `Fauna` (local font for the STRATA brand mark), display/sans headings, and monospace font for coordinates & telemetry
- **State Management**: Zustand
- **Data Layer**: Axios service layer with structured OML dataset
- **Motion & Smooth Scroll**: GSAP (`@gsap/react` & `ScrollTrigger`) + Lenis
- **Icons**: Lucide React
- **Deployment**: Vercel

---

## Getting Started Locally

1. **Install dependencies**

   ```bash
   npm install

2.  **Run the development server**

   
     ```bash
     npm run dev
     
3.  **Open the app**

Visit http://localhost:3000 for the landing page, /login for the gatekeeper screen, or /dashboard for the telemetry command center.

## Production Build & Vercel Deployment

Verify there are zero TypeScript, lint, or bundling issues before pushing:

Bash
pnpm lint
pnpm build

To deploy on Vercel:

1. Push the repository to GitHub.

2. Import the project into Vercel (framework preset: Next.js).

3. Keep the default build command (next build) and deploy.

## Disclaimer

This project was built as an independent engineering portfolio showcase using simulated/illustrative operational telemetry and transition data for demonstration purposes. It is not an official production system of Renaissance Africa Energy or its consortium partners.
