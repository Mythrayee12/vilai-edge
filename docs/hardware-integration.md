# Feather Vision — Physical Hardware Integration & Boundaries

**Organization:** Team Vilai Edge  
**Document:** Hardware Integration Contract, Telemetry Pipeline, and Boundaries  
**Document Status:** Pre-Integration Specification  

---

## 1. Verified Hardware Concepts (From Pitch Deck)

The following components are explicitly established in the primary product documentation:
1. **Mobility Platform:** Autonomous wheeled rover engineered to traverse narrow poultry cage aisles with obstacle avoidance.
2. **Vision Sensor:** Onboard optical camera recording birds across cage batteries.
3. **Environmental Sensor Suite:** Integrated digital temperature and relative humidity sensors measuring ambient shed microclimate.
4. **Edge Compute Engine:** On-device computing board running the offline edge pipeline:
   - *"Chicken Gate"* frame-filter algorithm (discards non-bird, blurry, and empty frames).
   - Anomaly screening model (detects abnormal postures and flags microclimate threshold breaches).
5. **Telemetry Delivery:** Transmits alert packets containing photo evidence, timestamp, and location coordinates to the farmer dashboard.

---

## 2. Technical Unknowns & Dependencies Requiring Engineering Confirmation

The following hardware parameters are **not yet confirmed** in product documentation and must **never be fabricated or assumed**:

| Hardware Domain | Confirmed Concept | Unknown Engineering Details (To Be Confirmed) |
| :--- | :--- | :--- |
| **Microcontroller / SBC** | Onboard edge compute | Specific processor (e.g. Raspberry Pi 5, Jetson Orin Nano, Rockchip RK3588, or custom PCB) |
| **Optical Camera** | Digital camera | Sensor model, optical resolution (e.g. 1080p vs. 4K), frame rate, field of view (FOV), shutter type |
| **Environmental Sensor** | Temp & Humidity | Bus interface (I2C, SPI, 1-Wire), sensor part number (e.g. SHT31, DHT22, BME280), polling interval |
| **Power & Battery** | Rechargeable rover | Chemistry (LiFePO4, Li-ion), capacity (Ah), voltage (12V/24V), BMS telemetry protocol, docking specs |
| **Connectivity Protocol** | Edge to Dashboard | Network transport (Local Wi-Fi 2.4/5GHz, LoRaWAN, Zigbee, Cellular 4G/LTE gateway, MQTT vs. HTTP POST) |
| **Aisle Localization** | Location-aware coordinates | Aisle coordinate mechanism (RFID tags, visual ArUco markers, wheel odometry / LiDAR SLAM, or cage encoders) |
| **Basic vs. Advanced** | ₹50k vs. ₹80k hardware tiers | Detailed chassis, camera, battery, or navigational differences between Basic and Advanced models |

---

## 3. Pre-Integration Verification Checklist

Before connecting physical rover hardware to the production backend:

1. **Verify Electrical & Physical Interfacing:**
   - Confirm operating voltages, thermal protection inside ammonia/dust-heavy poultry sheds, and IP rating.
2. **Confirm Payload & Protocol Specification:**
   - Lock telemetry JSON schema, message signing keys, and maximum image compression size.
3. **Validate Offline Edge Buffering:**
   - Test rover behavior when shed Wi-Fi is lost: rover must buffer up to 48 hours of alerts on local SD/NVMe storage and synchronize upon reconnection without packet duplication.
4. **Test Under Genuine Farm Noise:**
   - Test obstacle avoidance around feathers, litter debris, and farm workers.
   - Test "Chicken Gate" frame filtration with actual cage wire interference.

---

## 4. Development Fixture & Offline State Enforcement Rules

In adherence to Section 2 of the project requirements:
- **No Simulated Data As Operational:** Simulated telemetry must never be sent to production tables or presented as live farm data.
- **Explicit Offline Presentation:** When physical rovers or telemetry gateways are unconfigured, the dashboard UI must render:
  ```
  STATUS: OFFLINE / NOT CONFIGURED
  LAST COMMUNICATION: NONE RECORDED
  SENSORS: NO TELEMETRY STREAM AVAILABLE
  ```
- Any local development fixtures must be isolated inside clearly marked `dev-fixtures/` modules and gated by `VITE_ENABLE_DEV_MOCKS=false` by default.
