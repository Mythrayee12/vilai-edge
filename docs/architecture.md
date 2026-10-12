# Feather Vision — System Architecture & Technical Design

**Organization:** Team Vilai Edge  
**Document:** System Architecture & Technical Design Specification  
**Document Status:** Pre-Implementation Architectural Blueprint  

---

## 1. High-Level Architecture Overview

```
                                  +-----------------------------------------------+
                                  |            CLIENT BROWSER APPLICATION         |
                                  |   (React 18 + TypeScript + Vite + Tailwind)   |
                                  +-----------------------+-----------------------+
                                                          |
                          +-------------------------------+-------------------------------+
                          |                                                               |
                          v                                                               v
              +-----------------------+                                       +-----------------------+
              | PUBLIC PRODUCT PORTAL |                                       | AUTHENTICATED MONITOR |
              |  - Marketing & Specs  |                                       |       DASHBOARD       |
              |  - Pricing & Services |                                       |  - Farm / Shed Admin  |
              |  - Customise Preview  |                                       |  - Live Alerts & Tele |
              |  - Commercial Enquiry |                                       |  - Historical Trends  |
              +-----------+-----------+                                       +-----------+-----------+
                          |                                                               |
                          | HTTP POST /api/v1/enquiries                                   | REST API + Bearer JWT
                          |                                                               | (Role-Based Access)
                          +-------------------------------+-------------------------------+
                                                          |
                                                          v
                                  +-----------------------------------------------+
                                  |           NODE.JS / EXPRESS REST API          |
                                  |          (TypeScript + Express Router)        |
                                  +-----------------------+-----------------------+
                                                          |
                    +-------------------------------------+-------------------------------------+
                    |                                     |                                     |
                    v                                     v                                     v
          +-------------------+                 +-------------------+                 +-------------------+
          | AUTH & RBAC LAYER |                 | TELEMETRY INGEST  |                 | AUDIT & REPORTING |
          | - JWT Validation  |                 | - Telemetry Parse |                 | - Action Logger   |
          | - Role Controller |                 | - Threshold Check |                 | - Trend Queries   |
          | - Farm Tenancy    |                 | - Alert Generator |                 | - Export Builders |
          +-------------------+                 +-------------------+                 +-------------------+
                                                          |
                                                          v
                                  +-----------------------------------------------+
                                  |          POSTGRESQL DATABASE CLUSTER          |
                                  |  (Parameterized Queries, Migrations, Indexes) |
                                  +-----------------------------------------------+
                                                          ^
                                                          | Ingestion Endpoint (API Key / Mutual TLS)
                                                          |
                                  +-----------------------------------------------+
                                  |        FEATHER VISION PHYSICAL ROVER          |
                                  |   (Onboard Camera, Temp/RH, Offline Edge AI)  |
                                  +-----------------------------------------------+
```

---

## 2. Frontend Architectural Structure

The client application is organised as a modular React single-page application (SPA) with explicit boundary separation:

### 2.1 Route & Layout Hierarchy
```
/
├── public/                 # Static assets, branding logos, icons
└── src/
    ├── assets/             # Bundled vectors and images
    ├── components/
    │   ├── common/         # Buttons, Badges, Modals, Form Controls, Tables, EmptyStates
    │   ├── layout/         # PublicHeader, PublicFooter, DashboardSidebar, DashboardHeader
    │   ├── public/         # 16 sections for the public public website
    │   └── dashboard/      # FarmsView, ShedsView, RoversView, AlertsView, TelemetryView, ReportsView
    ├── contexts/           # AuthContext, NotificationContext, FarmSelectionContext
    ├── hooks/              # useAuth, useAlerts, useTelemetry, useFarmData
    ├── services/           # api.ts (Axios/Fetch client with interceptors, typed endpoints)
    ├── types/              # Domain models (User, Farm, Shed, Rover, Telemetry, Alert)
    ├── App.tsx             # Route definitions & top-level error boundaries
    └── main.tsx            # DOM root rendering
```

### 2.2 Public Portal vs. Dashboard Segregation
- **Public Website Routes (`/`, `/#pricing`, `/#contact`, etc.):** Completely decoupled from dashboard state. Contains confirmed pitch deck facts, zero fabricated live data, responsive mobile navigation, and validated enquiry dispatch.
- **Dashboard Routes (`/login`, `/dashboard`, `/dashboard/farms`, `/dashboard/alerts`, `/dashboard/telemetry`, `/dashboard/reports`):** Protected by `ProtectedRoute` wrapper verifying authenticated JWT status and tenant access permissions. If disconnected or unconfigured, dedicated `EmptyState` and `OfflineState` components are rendered.

---

## 3. Backend & API Architectural Structure

### 3.1 Technology Foundation
- **Runtime:** Node.js (v20+ LTS / v22)
- **Framework:** Express.js with TypeScript (`strict: true`)
- **Security Middleware:** `helmet`, `cors` (origin whitelisted), `express-rate-limit` (brute-force mitigation on login and enquiry endpoints)
- **Validation:** Zod or Joi schemas enforcing strict request payload typing before controller execution.
- **Data Access:** Parameterized PostgreSQL queries executed via `pg` connection pool with isolated transaction clients for atomic mutations.

### 3.2 Directory Layout
```
backend/
├── src/
│   ├── config/             # Environment parsing, database pool configuration
│   ├── controllers/        # AuthController, FarmController, AlertController, TelemetryController
│   ├── middleware/         # requireAuth, requireRole, validatePayload, errorHandler, auditLogger
│   ├── migrations/         # Up/Down SQL migration files
│   ├── repositories/       # Typed database access queries (parameterized SQL)
│   ├── routes/             # Express router declarations (/api/v1/...)
│   ├── services/           # AlertRuleService, TelemetryIngestionService, AuthService
│   ├── types/              # Shared API contract definitions
│   └── app.ts              # Express application setup and lifecycle hooks
└── server.ts               # HTTP server listener and graceful shutdown logic
```

---

## 4. PostgreSQL Relational Data Schema

```sql
-- 1. Users & Tenant Access
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('ADMINISTRATOR', 'FARM_MANAGER', 'FARM_OPERATOR')),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

-- 2. Commercial Farms
CREATE TABLE farms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    company_name VARCHAR(200) NOT NULL,
    location VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(50),
    contact_email VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- User-to-Farm Association (Multi-tenancy RBAC)
CREATE TABLE user_farm_assignments (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    farm_id UUID REFERENCES farms(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, farm_id)
);

-- 3. Poultry Sheds
CREATE TABLE sheds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    farm_id UUID REFERENCES farms(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    bird_capacity INTEGER NOT NULL DEFAULT 0,
    cage_type VARCHAR(100) NOT NULL, -- e.g. '3-Tier Battery', '4-Tier Battery'
    aisle_count INTEGER NOT NULL DEFAULT 1,
    length_meters NUMERIC(6, 2),
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 4. Rovers (Feather Vision Units)
CREATE TABLE rovers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    tier VARCHAR(50) NOT NULL CHECK (tier IN ('BASIC', 'ADVANCED')),
    assigned_shed_id UUID REFERENCES sheds(id) ON DELETE SET NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'OFFLINE' CHECK (status IN ('ACTIVE_PATROL', 'CHARGING', 'IDLE', 'OFFLINE')),
    battery_percentage NUMERIC(5, 2),
    last_communication TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 5. Environmental & Telemetry Observations
CREATE TABLE sensor_readings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rover_id UUID REFERENCES rovers(id) ON DELETE CASCADE,
    shed_id UUID REFERENCES sheds(id) ON DELETE CASCADE,
    aisle_identifier VARCHAR(50) NOT NULL,
    tier_identifier VARCHAR(50),
    temperature_celsius NUMERIC(5, 2) NOT NULL,
    relative_humidity_percent NUMERIC(5, 2) NOT NULL,
    captured_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sensor_readings_shed_time ON sensor_readings(shed_id, captured_at DESC);

-- 6. Alerts & Incident Evidence
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shed_id UUID REFERENCES sheds(id) ON DELETE CASCADE,
    rover_id UUID REFERENCES rovers(id) ON DELETE SET NULL,
    category VARCHAR(100) NOT NULL CHECK (category IN ('BIRD_ANOMALY', 'HEAT_STRESS_RISK', 'HUMIDITY_EXTREME', 'CONNECTIVITY_OFFLINE')),
    severity VARCHAR(50) NOT NULL CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    description TEXT NOT NULL,
    aisle_location VARCHAR(100) NOT NULL,
    image_evidence_url VARCHAR(500),
    detected_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'ACKNOWLEDGED', 'RESOLVED', 'DISMISSED')),
    acknowledged_by UUID REFERENCES users(id),
    acknowledged_at TIMESTAMPTZ,
    resolved_by UUID REFERENCES users(id),
    resolved_at TIMESTAMPTZ,
    resolution_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_alerts_shed_status ON alerts(shed_id, status);

-- 7. Audit Logging
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(100),
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- 8. Public Commercial Inquiries
CREATE TABLE enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference_code VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    farm_company VARCHAR(200) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    location VARCHAR(200) NOT NULL,
    farm_size VARCHAR(100),
    product_interest VARCHAR(100),
    enquiry_type VARCHAR(100),
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'NEW',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Security & Boundary Rules

1. **Authentication Enforcement:** All `/api/v1/dashboard/*` endpoints strictly require a valid JWT signature containing `userId` and `role`.
2. **Tenancy Checks:** A `FARM_MANAGER` or `FARM_OPERATOR` can only query or mutate resources (sheds, rovers, alerts, sensor readings) belonging to farms explicitly mapped in `user_farm_assignments`.
3. **No Decorative States:** If a rover has not communicated within the configured heartbeat threshold (e.g. 15 minutes), its status is displayed as `OFFLINE`, and no real-time speed, movement, or live sensor values are rendered.
