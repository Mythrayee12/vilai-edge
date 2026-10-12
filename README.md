# Vilai Edge — Feather Vision Platform Website

Modern, responsive website for **Vilai Edge** and its flagship autonomous poultry monitoring rover, **Feather Vision**. Built with **React 18**, **TypeScript**, and **Tailwind CSS**.

---

## 🌿 Brand Identity & Design System

- **Brand Theme:** Clean green-and-white aesthetic aligned with the official Vilai Edge logo and tagline *"Cultivating Sustainable Solutions"*.
- **Primary Color Palette:**
  - Deep Forest Green: `#103D20`
  - Dark Green: `#14532D`
  - Leaf Green: `#2E8B32`
  - Fresh Green: `#4CAF50`
  - Lime Accent: `#8BC34A`
  - Soft Mint: `#F0F7EE`
  - Pale Green: `#F6FAF4`
  - Crisp White: `#FFFFFF`
  - Body Text: Charcoal (`#1F2937` / `#374151`)
- **Typography & Aesthetic:** Modern Plus Jakarta Sans typography, generous whitespace, rounded clean cards, high-contrast accessible elements, subtle border treatments, and dark-forest footer styling.

---

## 🤖 Product Architecture: Feather Vision

Feather Vision is an AI-powered autonomous poultry monitoring rover engineered to patrol narrow commercial layer cage aisles. Key architectural features:
1. **Autonomous Patrol:** Obstacle-aware aisle traversal.
2. **Onboard Optical Vision:** Continuous screening across multi-tier battery cages.
3. **Environmental Telemetry:** Digital temperature and relative humidity sensing.
4. **Offline Edge Computing:** On-device "Chicken Gate" frame filtration and anomaly screening without requiring continuous cloud or Wi-Fi connectivity.
5. **Location-Aware Alerts:** Actionable dashboard alerts featuring verified photographic evidence, precise aisle/cage coordinates, and timestamps.

> **Responsible AI Notice:** Feather Vision is an automated screening and risk-awareness tool, not a veterinary diagnostic device. It does not definitively diagnose avian diseases or guarantee prevention of mortality.

---

## 📋 Included Website Sections (All 16 Implemented)

1. **Navigation:** Sticky & mobile-responsive header with logo, section anchors, and green *Request a Demo* CTA.
2. **Hero:** Headline: *"Smarter Poultry Farming Starts with Intelligent Monitoring."*, Feather Vision value proposition, interactive rover telemetry visual, and quick simulator links.
3. **Product Highlights:** 5 core pillars: Autonomous patrol, Camera observation, Temperature & humidity sensing, AI-assisted risk detection, and Location-aware alerts.
4. **About Vilai Edge:** Company mission, sustainable agricultural robotics philosophy, and technology focus.
5. **Problems Solved:** Manual inspection bottlenecks, dense cage visibility limitations, delayed risk awareness, and commercial financial exposure (featuring the 10,000-bird farm summer heat stress scenario with ₹3,00,000 potential loss risk).
6. **How It Works:** 5-step pipeline: *Autonomous Patrol → Camera Capture → Chicken Gate Filter → Offline Edge Classification → Farmer Dashboard Alert*.
7. **Product Details:** In-depth hardware capabilities and explicit diagnostic scope transparency disclaimer.
8. **Product Pricing:** Two confirmed deployment cards:
   - **Feather Vision Basic — ₹50,000**
   - **Feather Vision Advanced — ₹80,000**
   - Includes full editable specification comparison table distinguishing confirmed vs. pending details.
9. **Services:** 3 service pillars: *Rover Deployment* (one-time), *Monitoring & Analytics* (recurring), and *Maintenance & Technical Support* (service).
10. **Subscription Pricing:** Verified range of **₹2,499 – ₹8,299** with explicit disclosure that the billing period is under commercial confirmation.
11. **Benefits:** Consistent monitoring, earlier risk detection, verifiable photo evidence, and multi-shed operational oversight.
12. **Target Customers:** Large-scale layer farms, poultry integrators, high-density operations, and Tier-2 farms, featuring 2024–25 Indian commercial layer market data (439M birds nationwide).
13. **Configure Feather Vision for Your Farm:** Visual farm customisation explorer with bird count, shed count, cage tiers, aisle dimensions, and *Discuss Your Farm Requirements* enquiry trigger.
14. **FAQ Section:** Accordion answering questions on mechanics, Basic vs Advanced, sensors, edge connectivity, subscriptions, and services based strictly on confirmed information.
15. **Contact & Enquiry Form:** Complete accessible form collecting name, farm/company, email, phone, location, farm size, product interest, enquiry type, and message with validation and submission states.
16. **Footer:** Dark-forest footer with logo, tagline *"Cultivating Sustainable Solutions"*, sitemap links, and legal transparency modals.
17. **Bonus — Live Alert Dashboard Simulator Modal:** Interactive simulation showing what a live alert with photographic evidence and temperature alert looks like.

---

## 🔍 Specification & Information Audit

### Confirmed Information (Integrated)
- Product Name: Feather Vision
- Company Name: Vilai Edge
- Tagline: "Cultivating Sustainable Solutions"
- Base Pricing: ₹50,000 (Basic), ₹80,000 (Advanced)
- Subscription Range: ₹2,499 – ₹8,299
- Sensors: Digital Optical Camera, Temperature Sensor, Relative Humidity Sensor
- Edge Processing: "Chicken Gate" frame filtration & offline classification
- Market Target: Commercial layer farms in India (Tamil Nadu 87.5M, Andhra Pradesh 93.7M, Telangana 53.6M, Rest of India 202.3M; 439M Total)
- Revenue Pillars: Deployment, Subscription, Maintenance & Support

### Information Requiring Commercial & Engineering Confirmation (Marked Transparently)
- **Differential Hardware Specs:** Specific camera megapixel resolution, lens field-of-view variants, and battery Ah capacity differences between Basic (₹50k) and Advanced (₹80k).
- **Subscription Billing Period:** Whether the ₹2,499–₹8,299 range is billed monthly, per flock batch cycle, or annually.
- **Maintenance SLA Tiers:** Specific parts replacement warranty periods and emergency on-site response timeframes.
- **Turning Radius & Floor Specs:** Maximum floor gradient and minimum aisle turning clearance for rover docking.

---

## 🚀 Setup & Execution Instructions

### Prerequisites
- Node.js (v18+ recommended, v22 tested)
- npm (v9+ recommended, v10 tested)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
Generates an optimized static bundle in the `dist/` directory with zero TypeScript or bundling errors.

### 4. Preview Production Build
```bash
npm run preview
```
Serves the generated production build locally.
