# Vilai Edge — Feather Vision Platform

Official web platform for **Vilai Edge** (*"Cultivating Sustainable Solutions"*) and its autonomous poultry monitoring rover, **Feather Vision**. Built as a multi-page React + TypeScript application and deployed on Vercel.

**Live Production:** [vilai.vercel.app](https://vilai.vercel.app)  
**Official Contact:** [vilaiedge@gmail.com](mailto:vilaiedge@gmail.com)

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Routing:** React Router v7 (`BrowserRouter` with Vercel SPA rewrites)
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3 (`DM Serif Display` + `DM Sans` editorial typography)
- **Icons:** Lucide React
- **Deployment:** Vercel (`vercel.json` preconfigured for Vite + SPA fallback)

---

## Application Architecture & Pages

| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero showcase with rover imagery, scrolling capability ticker, approach statement, platform division links, and South India poultry belt deployment banner. |
| `/technology` | `TechnologyPage` | Autoplay/loop muted patrol video (`rover-patrol-demo.mp4`), "Chicken Gate" wire-filtration overview, 100% offline edge screening, and spatial microclimate profiling. |
| `/configurations` | `ConfigurationsPage` | Uncropped rover hardware gallery (vertical optical mast, field terminal, deployment unit), **Feather Vision Basic (₹50,000)** vs **Advanced (₹80,000)** pricing cards, subscription tier overview (`₹2,499 – ₹8,299`), and spec comparison table. |
| `/farm-layout` | `FarmLayoutPage` | Interactive farm sizing configurator (bird count, shed count, battery tiers, aisle length, preferred configuration) that prefills the engineering inquiry form. |
| `/services` | `ServicesPage` | Three commercial lifecycle pillars: Rover Deployment, Monitoring & Analytics, and Maintenance & Support. |
| `/about` | `AboutPage` | Company context, inspection challenges across dense battery aisles (including field hardware photo and 10,000-bird summer heat scenario), and 5-stage operational pipeline. |
| `/faq` | `FaqPage` | Dedicated Knowledge Base covering robotics mechanics, diagnostic scope disclaimers, Basic vs. Advanced differences, offline AI, sensors, and billing. |
| `/contact` | `ContactPage` | Validated commercial inquiry form with prefilled farm parameters, privacy modal trigger, and direct engineering contact details (`vilaiedge@gmail.com`). |

---

## Feather Vision Product Highlights

- **Autonomous Ground Patrol:** Obstacle-aware navigation tailored to standard commercial layer cage aisles.
- **Onboard Optical Vision:** Multi-tier camera mast coverage (Tiers 1–4 on Advanced) for continuous visual inspection.
- **"Chicken Gate" Edge Filtering:** Prunes empty wire/feeder frames locally on-device before running heavier neural inference.
- **100% Offline Screening:** Operates inside high-attenuation metal sheds without continuous Wi-Fi; syncs compressed alert evidence when connectivity is available.
- **Environmental Telemetry:** Bird-height digital temperature and relative humidity profiling to surface localized heat stress and dead-air zones.

> **Responsible AI Scope:** Feather Vision is an assisted screening and risk-awareness platform, not a veterinary diagnostic device. It flags visual indicators and microclimate anomalies for timely human inspection.

---

## Design System

Configured in `tailwind.config.js` and `src/index.css`:

- **Palette (`agrid`):**
  - Forest: `#103D20` | Deep: `#0D3523`
  - Leaf: `#2E8B32` | Fresh: `#4CAF50` | Lime: `#8BC34A`
  - Sage Tint: `#E8F5E9` | Warm Surface: `#F8FAF7` | Border: `#CFE6D4`
- **Typography:** `DM Serif Display` (`font-serif`) for editorial headings; `DM Sans` (`font-sans`) for body copy.

---

## Project Structure

```text
Villai/
├── index.html                  # HTML entry & Google Fonts (DM Serif Display, DM Sans)
├── package.json                # Scripts and dependencies
├── tailwind.config.js          # Custom color palette & font families
├── vercel.json                 # Vercel Vite config & SPA fallback rewrite
├── public/                     # Static media (rover photos, patrol MP4, brand logos)
└── src/
    ├── App.tsx                 # Router, global layout, and farm-config prefill state
    ├── index.css               # Tailwind base layers, button helpers, marquee & scrollbar
    ├── data/
    │   └── siteData.ts         # Spec comparison matrix, 5-step pipeline, and FAQ content
    ├── components/             # Reusable UI sections, navbar, footer, showcase, modals
    └── pages/                  # Route-level page components
```

---

## Local Development & Deployment

### Prerequisites
- Node.js 18+ (tested with Node 22 / 24)
- npm 9+

### Setup & Commands

```bash
# Install dependencies
npm install

# Start Vite dev server (http://localhost:5173)
npm run dev

# Type-check and build production bundle into dist/
npm run build

# Preview production bundle locally
npm run preview
```

### Vercel Deployment

`vercel.json` handles Vite builds (`npm run build` → `dist/`) and rewrites all client-side routes to `/index.html`.

```bash
npx vercel --prod
```
