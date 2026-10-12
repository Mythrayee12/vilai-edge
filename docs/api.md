# Feather Vision — REST API Contract Specification

**Version:** 1.0.0  
**Base URL:** `/api/v1`  
**Security:** Bearer JWT in `Authorization` header for protected routes  
**Error Standard:** RFC 7807 compatible JSON structure  

---

## 1. Standard Response & Error Envelope

### Standard Success Response
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2026-10-12T09:15:00.000Z",
    "totalCount": 42,
    "page": 1,
    "pageSize": 20
  }
}
```

### Standard Error Response
```json
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "The provided email and password combination is invalid.",
    "details": [
      {
        "field": "email",
        "issue": "Must be a valid email format"
      }
    ],
    "timestamp": "2026-10-12T09:15:00.000Z"
  }
}
```

---

## 2. Public Endpoints (No Auth Required)

### 2.1 Submit Commercial Enquiry
- **Method:** `POST /api/v1/enquiries`
- **Rate Limit:** 5 requests / 15 minutes per IP
- **Request Body:**
```json
{
  "fullName": "Ramesh Kumar",
  "farmCompany": "Sri Balaji Poultry Farm",
  "email": "ramesh@poultryfarm.in",
  "phone": "+919876543210",
  "location": "Namakkal, Tamil Nadu",
  "farmSize": "25,000 – 50,000 birds",
  "productInterest": "Feather Vision Advanced (₹80,000)",
  "enquiryType": "Request a Demo",
  "message": "We have 4 sheds with 3-tier battery cages. Interested in field trial."
}
```
- **Responses:**
  - `201 Created`: Returns `{ "success": true, "data": { "referenceCode": "VE-748291" } }`
  - `400 Bad Request`: Validation failure on phone, email, or missing fields.

---

## 3. Authentication Endpoints

### 3.1 User Login
- **Method:** `POST /api/v1/auth/login`
- **Request Body:**
```json
{
  "email": "manager@poultryfarm.in",
  "password": "StrongPassword123!"
}
```
- **Responses:**
  - `200 OK`:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "user": {
      "id": "c1f8a845-8120-4b2a-bfbe-d45091c6e123",
      "email": "manager@poultryfarm.in",
      "fullName": "K. Senthil",
      "role": "FARM_MANAGER",
      "assignedFarms": ["f8372d81-7c91-4cf5-8021-93c6600a9411"]
    }
  }
}
```
  - `401 Unauthorized`: Invalid credentials.

### 3.2 Current User Profile
- **Method:** `GET /api/v1/auth/me`
- **Headers:** `Authorization: Bearer <TOKEN>`
- **Responses:** `200 OK` with user record or `401 Unauthorized`.

---

## 4. Farms & Sheds Endpoints

### 4.1 List Assigned Farms
- **Method:** `GET /api/v1/farms`
- **Access:** Administrator, Farm Manager, Farm Operator (filtered by user assignments)
- **Responses:** `200 OK` with list of farms.

### 4.2 List Sheds in Farm
- **Method:** `GET /api/v1/farms/:farmId/sheds`
- **Responses:** `200 OK`:
```json
{
  "success": true,
  "data": [
    {
      "id": "e9381742-88aa-419b-a719-72c01994b721",
      "farmId": "f8372d81-7c91-4cf5-8021-93c6600a9411",
      "name": "Shed 02 (North Layer)",
      "birdCapacity": 12000,
      "cageType": "3-Tier Battery",
      "aisleCount": 4,
      "lengthMeters": 90.0,
      "activeRover": {
        "id": "rov-fv01",
        "serialNumber": "FV-2025-001",
        "status": "ACTIVE_PATROL",
        "batteryPercentage": 82.5,
        "lastCommunication": "2026-10-12T09:14:22.000Z"
      }
    }
  ]
}
```

---

## 5. Telemetry & Sensor Readings Endpoints

### 5.1 Ingest Rover Telemetry (Hardware Ingest)
- **Method:** `POST /api/v1/telemetry/ingest`
- **Headers:** `X-Rover-Api-Key: <SECRET>`
- **Request Body:**
```json
{
  "roverSerialNumber": "FV-2025-001",
  "shedId": "e9381742-88aa-419b-a719-72c01994b721",
  "aisleIdentifier": "Aisle-03",
  "tierIdentifier": "Tier-2",
  "batteryPercentage": 81.0,
  "temperatureCelsius": 33.4,
  "relativeHumidityPercent": 76.5,
  "capturedAt": "2026-10-12T09:14:20.000Z"
}
```
- **Responses:** `202 Accepted`

### 5.2 Query Latest Readings by Shed
- **Method:** `GET /api/v1/sheds/:shedId/readings?limit=50`
- **Responses:** `200 OK` array of historical readings or `{ "data": [] }` if no readings exist.

---

## 6. Alerts & Incident Management Endpoints

### 6.1 List Alerts
- **Method:** `GET /api/v1/alerts?shedId=&status=&severity=&page=1&pageSize=20`
- **Responses:** `200 OK`:
```json
{
  "success": true,
  "data": [
    {
      "id": "alt-98213",
      "shedId": "e9381742-88aa-419b-a719-72c01994b721",
      "shedName": "Shed 02",
      "category": "HEAT_STRESS_RISK",
      "severity": "HIGH",
      "description": "Temperature exceeded 33°C in Aisle-03 during patrol pass",
      "aisleLocation": "Aisle-03, Tier-2, Cage 142",
      "imageEvidenceUrl": "/evidence/fv01_20261012_091420.jpg",
      "detectedAt": "2026-10-12T09:14:20.000Z",
      "status": "OPEN",
      "acknowledgedBy": null,
      "acknowledgedAt": null
    }
  ]
}
```

### 6.2 Acknowledge Alert
- **Method:** `POST /api/v1/alerts/:alertId/acknowledge`
- **Access:** Farm Manager, Administrator
- **Responses:** `200 OK` (updates status to `ACKNOWLEDGED` with user ID timestamp).

### 6.3 Resolve Alert
- **Method:** `POST /api/v1/alerts/:alertId/resolve`
- **Access:** Farm Manager, Administrator
- **Request Body:**
```json
{
  "resolutionNotes": "Checked fans in Aisle-03. Sprinklers engaged. Birds observed normal."
}
```
- **Responses:** `200 OK` (updates status to `RESOLVED`).

---

## 7. Reports & Historical Trends Endpoints

### 7.1 Historical Climate Trends
- **Method:** `GET /api/v1/reports/trends?shedId=&startDate=&endDate=&metric=temp_humidity`
- **Responses:** `200 OK` with aggregate time-bucketed points (`timestamp`, `avgTemp`, `maxTemp`, `avgHumidity`).
