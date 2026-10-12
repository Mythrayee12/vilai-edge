# Feather Vision — Manual Implementation Plan & Verification Checklist

**Organization:** Team Vilai Edge  
**Document:** Human-Directed Engineering Sequence, File Structure & Verification Checklist  
**Document Status:** Actionable Implementation Plan  

---

## 1. Directory & File Structure Plan

```
/home/mythrayee/Desktop/Villai/
├── README.md
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── api.md
│   ├── hardware-integration.md
│   └── implementation-plan.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── public/
│   ├── vilai-edge-logo.png
│   └── vilai-edge-icon.png
├── src/
│   ├── assets/
│   │   ├── vilai-edge-logo.png
│   │   └── vilai-edge-icon.png
│   ├── config/
│   │   ├── brand.ts                    # Colors, typography, constants
│   │   └── constants.ts                # Confirmed pricing & spec tables
│   ├── types/
│   │   ├── auth.ts                     # User, Role, Session
│   │   ├── farm.ts                     # Farm, Shed, Rover
│   │   ├── telemetry.ts                # SensorReading, Alert, Telemetry
│   │   └── enquiry.ts                  # Public enquiry payload
│   ├── services/
│   │   ├── api.ts                      # Base fetch client with JWT interceptor
│   │   ├── authService.ts              # Login, logout, current user
│   │   ├── farmService.ts              # Farms and sheds CRUD
│   │   ├── alertService.ts             # Alert fetch, acknowledge, resolve
│   │   └── telemetryService.ts         # Sensor readings, rover heartbeats
│   ├── contexts/
│   │   ├── AuthContext.tsx             # Auth state provider and token manager
│   │   └── FarmContext.tsx             # Active farm selection provider
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── EmptyState.tsx          # Crucial: explicit empty/offline views
│   │   │   └── StatCard.tsx
│   │   ├── layout/
│   │   │   ├── PublicNavbar.tsx        # Public website sticky header
│   │   │   ├── PublicFooter.tsx        # Public website dark footer
│   │   │   ├── DashboardLayout.tsx     # Authenticated sidebar + topbar layout
│   │   │   ├── DashboardSidebar.tsx
│   │   │   └── DashboardHeader.tsx
│   │   ├── public/                     # Public website sections (16 sections)
│   │   │   ├── Hero.tsx
│   │   │   ├── Highlights.tsx
│   │   │   ├── About.tsx
│   │   │   ├── ProblemsSolved.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── ProductDetails.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Subscription.tsx
│   │   │   ├── Benefits.tsx
│   │   │   ├── TargetCustomers.tsx
│   │   │   ├── FarmConfigurator.tsx
│   │   │   ├── Faq.tsx
│   │   │   └── ContactForm.tsx
│   │   └── dashboard/                  # Authenticated views
│   │       ├── OverviewView.tsx        # Operational KPIs & alert summary
│   │       ├── FarmsView.tsx           # Farm directory & shed association
│   │       ├── RoverView.tsx           # Rover connectivity status & telemetry
│   │       ├── AlertsView.tsx          # Alert triage table with image evidence modal
│   │       ├── TelemetryView.tsx       # Live temp/RH streams & aisle tracking
│   │       └── ReportsView.tsx         # Historical analytics & trend charts
│   ├── pages/
│   │   ├── PublicHomePage.tsx          # Public landing portal
│   │   ├── LoginPage.tsx               # Authenticated login page
│   │   └── DashboardPage.tsx           # Authenticated shell
│   ├── App.tsx                         # Client-side router & route protection
│   ├── index.css                       # Brand styles & utilities
│   └── main.tsx                        # Root bootstrap
```

---

## 2. Ordered Implementation Sequence (Sprints)

### Phase 1: Foundation & Public Product Portal (Completed & Verified)
- [x] Verify brand identity, green color scheme (`#103D20`, `#14532D`, `#2E8B32`, etc.), logo usage.
- [x] Implement all 16 required public website sections with verified product facts.
- [x] Implement pricing transparency (Basic ₹50,000, Advanced ₹80,000, Subscription ₹2,499–₹8,299).
- [x] Ensure zero disease diagnosis or mortality reduction claims.
- [x] Form submission with local persistence, input validation, and reference code generation.

### Phase 2: Route Segregation & Authentication Gateway
- [ ] Install and configure `react-router-dom` for distinct public and dashboard routes:
  - Public route: `/` (Landing website)
  - Auth route: `/login` (Secure login form with email/password)
  - Dashboard route: `/dashboard/*` (Protected by `AuthContext`)
- [ ] Build `AuthContext` to manage JWT tokens, user roles (`ADMINISTRATOR`, `FARM_MANAGER`, `FARM_OPERATOR`), and session expiration.
- [ ] Provide explicit authentication errors on invalid credentials with rate limiting feedback.

### Phase 3: Authenticated Dashboard Shell & Tenant Layout
- [ ] Implement `DashboardLayout` with responsive dark-green sidebar (`#103D20`), active farm switcher, user profile chip, and breadcrumb bar.
- [ ] Implement `EmptyState` and `OfflineState` components for all unconfigured resources.
- [ ] Build role-based route guard preventing unauthorized role access (e.g. operators accessing farm settings).

### Phase 4: Operational Dashboard Views
- [ ] **Overview View:** Display registered farms, sheds, active rovers, open alerts count, and recent events. When no hardware is connected, display `OFFLINE / NO LIVE TELEMETRY` instead of fabricated numbers.
- [ ] **Farms & Sheds Management:** Create, view, and edit farm entities and shed dimensions (tiers, aisle length, bird capacity).
- [ ] **Rover Monitoring View:** Display rover serial number, assigned shed, connection status, battery percentage (if reported), and last heartbeat timestamp.
- [ ] **Alerts & Risk Management:** List open/acknowledged/resolved alerts with categories (`BIRD_ANOMALY`, `HEAT_STRESS_RISK`, `HUMIDITY_EXTREME`, `CONNECTIVITY_OFFLINE`). Provide photo evidence viewer modal and acknowledgment action.
- [ ] **Telemetry & Climate Trends:** Interactive Recharts component plotting temperature and humidity over time for selected sheds.

### Phase 5: Backend API & PostgreSQL Database
- [ ] Initialize Express.js TypeScript server in `backend/` with PostgreSQL connection pool.
- [ ] Execute database migrations from `docs/architecture.md`.
- [ ] Implement parameterized repositories and service layers for Auth, Farms, Sheds, Rovers, Telemetry, Alerts, and Enquiries.
- [ ] Enforce backend RBAC checks and JWT verification on all `/api/v1/dashboard/*` endpoints.

### Phase 6: End-to-End Testing & Verification
- [ ] Write Vitest unit tests for AuthContext and utility calculations.
- [ ] Write integration tests for API endpoints using Supertest.
- [ ] Verify accessibility (WCAG AA contrast, keyboard navigation, `aria-label` attributes).

---

## 3. Human Developer Verification Checklist

Before publishing or deploying any release, verify each item:

- [ ] **Brand Consistency:** Are all headings using forest/dark green? Are backgrounds predominantly white/pale mint? Is the Vilai Edge logo unaltered?
- [ ] **Public Portal Accuracy:**
  - Are prices strictly ₹50,000 (Basic), ₹80,000 (Advanced), and ₹2,499–₹8,299 (Subscription)?
  - Is the subscription billing period explicitly marked as requiring confirmation?
  - Are hardware feature differences between Basic and Advanced explicitly disclosed as pending confirmation?
- [ ] **No Fabricated Claims:**
  - Are there zero claims that Feather Vision diagnoses diseases?
  - Are there zero claims of guaranteed mortality prevention?
  - Is the 10,000-bird summer heat stress calculation clearly labeled as illustrative?
- [ ] **Dashboard Truth in Data:**
  - If no rover is connected, does the rover view state `OFFLINE / NOT CONFIGURED` rather than fabricating live movement or speed?
  - Are sensor readings displayed with actual timestamps and shed references?
  - Are mock development fixtures gated behind `VITE_ENABLE_DEV_MOCKS=false` in production builds?
- [ ] **Security & RBAC:**
  - Are dashboard endpoints secured with backend role checks (not just hidden UI buttons)?
  - Are passwords hashed with bcrypt (minimum 10 rounds)?
  - Are all database queries parameterized to prevent SQL injection?
- [ ] **Code Cleanliness:**
  - Does `npm run build` pass with zero TypeScript errors under `strict: true`?
  - Are there any console errors or broken navigation links?
