# Feather Vision — Product & System Requirements Specification

**Organization:** Team Vilai Edge  
**Product:** Feather Vision (AI-Powered Autonomous Poultry Monitoring Rover)  
**Primary Source of Truth:** `Present by VILAI EDGE.pdf` pitch deck and verified engineering/commercial schedules.  
**Document Status:** Pre-Implementation Specification Benchmark  

---

## 1. Product Summary & Mission

Feather Vision is an autonomous, AI-powered agricultural monitoring rover engineered by **Vilai Edge** specifically for intensive commercial poultry environments (primarily commercial layer batteries and dense cage aisles). 

### Confirmed Core Mission
- **Target Bottleneck:** Large commercial layer sheds feature long, narrow cage aisles where manual physical inspection is exhausting, intermittent, and prone to overlooking birds on high or low cage tiers.
- **Flock Threat:** Extreme summer ambient temperatures cause heat stress, spiking mortality from normal baselines (~3–4%) to severe loss levels (10–20%), resulting in substantial avoidable financial loss per flock batch (e.g. up to ₹3,00,000 for a 10,000-bird house).
- **Core Product Value:** Continuous autonomous aisle patrol, high-resolution optical observation, microclimate telemetry (temperature & relative humidity), on-device edge filtration ("Chicken Gate"), and delivery of location-aware alerts with photographic evidence and timestamps directly to farm supervisors.
- **Diagnostic Boundary:** Feather Vision is strictly an operational screening and risk-awareness platform. **It does not provide definitive medical veterinary diagnoses, nor does it guarantee mortality prevention or specific financial returns.**

---

## 2. Requirement Segregation: Public Website vs. Authenticated Dashboard

The system comprises two distinct application contexts with separated routing, security, and layouts:

| Requirement Area | Public-Facing Website | Authenticated Monitoring Dashboard |
| :--- | :--- | :--- |
| **Audience** | Prospective clients, poultry integrators, farm owners | Authorised farm managers, operators, system administrators |
| **Primary Goal** | Product education, verified pricing, commercial enquiries | Real-time flock oversight, alert triaging, telemetry logs |
| **Authentication** | None (public access) | Mandatory JWT / Secure Session with backend RBAC |
| **Data Nature** | Static confirmed marketing & technical specifications | Live ingested telemetry, shed statuses, alert records |
| **Handling of Missing Data** | Transparent disclosure tags ("Requires Confirmation") | Explicit *Offline*, *Not Configured*, or *Empty* states |

---

## 3. Public-Facing Website Requirements

1. **Brand Visual Identity:**
   - Forest Green (`#103D20`), Dark Green (`#14532D`), Leaf Green (`#2E8B32`), Fresh Green (`#4CAF50`), Lime Accent (`#8BC34A`), Soft Mint (`#F0F7EE`), Pale Green (`#F6FAF4`), White (`#FFFFFF`).
   - Dark Charcoal text (`#202820` / `#667367`). Subtle light borders (`#DCE8D8`).
   - Clean, professional typography (Manrope/Inter), generous whitespace, no decorative fake badges or stock imagery represented as genuine hardware.
2. **Navigation:**
   - Official Vilai Edge emblem and wordmark.
   - Links: Home, About, Feather Vision, Pricing, Services, Contact.
   - Action: Request a Demo CTA.
3. **Hero:**
   - Heading: *"Smarter Poultry Farming Starts with Intelligent Monitoring."*
   - Verifiable description of the autonomous rover and edge screening pipeline.
   - Action buttons: *Explore Feather Vision* and *Request a Demo*.
4. **About Vilai Edge:**
   - Grounded mission focusing on technology-driven sustainable agricultural automation.
   - Zero fabricated company histories, fictitious founding dates, or fake customer logos.
5. **Problems Addressed:**
   - Manual inspection fatigue in long aisles.
   - Limited visibility across multi-tier cage batteries.
   - Delayed awareness of environmental/bird anomalies.
   - Illustrative 10,000-bird summer heat stress model (labeled clearly as illustrative, not guaranteed).
6. **Product Capabilities & How It Works:**
   - 5-step pipeline: Autonomous Patrol → Camera Capture → Chicken Gate Filter → AI-Assisted Classification → Farmer Dashboard Alert.
   - Offline edge processing architecture.
7. **Confirmed Pricing:**
   - Feather Vision Basic: **₹50,000** (one-time hardware deployment).
   - Feather Vision Advanced: **₹80,000** (one-time hardware deployment).
   - Monitoring & Analytics Subscription: **₹2,499 – ₹8,299**.
   - Note: Feature differentials between Basic and Advanced and subscription billing frequency are explicitly marked as *Requiring Commercial Confirmation*.
8. **Services:**
   - Rover Deployment, Monitoring & Analytics, Maintenance & Technical Support.
9. **Configure Feather Vision for Your Farm:**
   - Parameter exploration (bird count, shed count, cage tiers, aisle dimensions).
   - Pre-fills enquiry form. No automated pricing calculators until engineering coverage rules are ratified.
10. **FAQ & Contact Form:**
    - Confirmed facts only. Validated contact form with distinct submission states and privacy notice.

---

## 4. Authenticated Monitoring Dashboard Requirements

### 4.1 Access Control & Roles (RBAC)
- **Administrator:** Full management of tenant farms, sheds, rover assignments, user accounts, system configuration, and audit logs.
- **Farm Manager:** Operational view of assigned farms and sheds, active telemetry review, alert acknowledgment and resolution, historical analytics inspection.
- **Farm Operator:** Assigned shed viewing, rover operational telemetry checks, operational task execution logging.

### 4.2 Functional Modules
1. **Authentication:**
   - Email/password authentication with bcrypt hashing.
   - Stateless signed JWT or secure HTTP-only session cookie.
   - Form-level and API-level validation with explicit error feedback.
2. **Farm & Shed Management:**
   - Multi-tenant data structure associating sheds to farms.
   - Shed attributes: Name/Code, Cage System Type (e.g. 3-tier battery), Row/Aisle count, Dimensions.
3. **Rover Monitoring:**
   - Status indicators: Online/Active Patrol, Charging, Idle, Disconnected/Offline.
   - Telemetry fields: Battery %, Signal/Gateway RSSI, Current Aisle/Tier Location, Last Heartbeat Timestamp.
   - *State requirement:* When real hardware is disconnected, explicitly show `OFFLINE / NO TELEMETRY`.
4. **Environmental & Optical Telemetry:**
   - Temperature (°C) and Relative Humidity (% RH) with timestamp and sensor identifier.
   - Camera frame captures associated with specific shed aisles.
   - Configurable environmental thresholds (e.g. Warning: >31°C, Critical: >34°C).
5. **Alerts & Risk Management:**
   - Alert lifecycle: `DETECTED` → `ACKNOWLEDGED` → `RESOLVED` / `DISMISSED`.
   - Alert details: Severity (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), Category (`BIRD_ANOMALY`, `TEMPERATURE_HEAT_STRESS`, `HUMIDITY_EXTREME`, `ROVER_CONNECTIVITY`), Evidence frame, Aisle/Tier coordinates, Timestamp, Audit history.
6. **Historical Analytics & Reports:**
   - Temperature & humidity trend series over selected timeframes.
   - Alert frequency breakdowns by category and shed.
   - Exportable monitoring summary.

---

## 5. Explicit Prohibitions & Anti-Hallucination Boundaries

1. **No Simulated Data as Real:** Mock development fixtures must be isolated behind explicit local mock flags and never rendered as operational telemetry.
2. **No Medical Claims:** Language must strictly refer to *"suspected risk"*, *"abnormal bird posture"*, or *"elevated temperature alert"*, never diagnosing diseases (e.g. Newcastle, Avian Influenza) or guaranteeing zero mortality.
3. **No Fabricated Pricing Rules:** Never calculate multi-rover formulas or arbitrary discounts without written commercial specification.
