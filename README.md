# AutoGuard — Intelligent Vehicle Key-Lockout & Emergency Access System

AutoGuard is a cross-platform mobile/web application and hardware integration platform designed to prevent vehicle key lockouts. It continuously monitors cabin key proximity, door latch status, battery levels, and location telemetry, providing identity verification via 2FA OTP, emergency helper dispatch, and remote physical door unlocking via an ESP32 microcontroller and servo motor.

---

## 🌟 Core Flow Principle
**Detect** (ESP32 Sensors) ➔ **Verify** (2FA OTP) ➔ **Assist** (Emergency Dispatch) ➔ **Unlock** (ESP32 Servo Actuation) ➔ **Record** (Audit Log)

---

## 🚀 Features & Screen Overview

1. **Login & Registration**: Auth via mobile OTP or email, add vehicle specs (Make, Model, License Plate, VIN), and emergency contact list setup.
2. **Home Dashboard**: Live connection status, key cabin presence status, door latch status, battery percentage, location status, and primary CTA `"REQUEST EMERGENCY ASSISTANCE"`.
3. **Lockout Alert Screen**: Instant alert overlay triggered when Key Detected = TRUE and Door = LOCKED. Displays location, detection time, and action buttons (`Request Assistance` & `Dismiss Alert`).
4. **Emergency Assistance**: Problem summary, live GPS metrics, helper info, and confirmation workflow (`"Assistance Request Sent ✓"`).
5. **OTP Verification**: Pin input supporting predefined demo OTP (`123456`), auto-fill hint, and `"Identity Verified ✓"`.
6. **Vehicle Unlock**: Pre-action status `"Locked"`, high-impact button **"UNLOCK VEHICLE"**, mechanical servo angle gauge (0° ➔ 90°), REST API request to ESP32 board, and update to **"Vehicle Unlocked"**.
7. **Location**: Interactive Leaflet Map with glowing vehicle marker, GPS satellite lock metrics, and **Offline Cached Location Fallback** mode toggle.
8. **History Audit Log**: Chronological audit trail showing Date, Time, Event, Status, search filter, and CSV audit log download.
9. **Settings & Hardware Config**: Profile editor, vehicle specs, emergency contacts manager, security/OTP parameters, notification toggles, offline location settings, and "About AutoGuard" info page.

---

## 🛠️ Hardware Integration (ESP32 + SG90 Servo)

- **Interactive Hardware Simulator Dock**: Floating dock built into the web app allowing real-time toggling of physical sensor inputs (GPIO 34 Key Sensor, GPIO 35 Door Latch, Battery Voltage, GPS Signal, and Servo Angle Gauge 0°–90°).
- **Arduino C++ Firmware Sketch**: Ready-to-flash code available in [`firmware/esp32_autoguard.ino`](firmware/esp32_autoguard.ino).

### ESP32 Pinout Wiring:
- **GPIO 18**: Servo Motor Signal (SG90 PWM)
- **GPIO 34**: Key Cabin Proximity Sensor (Active HIGH)
- **GPIO 35**: Door Latch Microswitch (Active LOW when locked)
- **GPIO 2**: Status Indicator LED

---

## 💻 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, Leaflet Maps, Canvas Confetti
- **Backend / API**: ESP32 REST Endpoints (`POST /api/unlock`, `GET /api/status`)
- **Firmware**: Arduino C++ for ESP32 (WROOM-32)

---

## 🚦 Quick Start (Local Run)

1. Clone repository:
   ```bash
   git clone https://github.com/sadiyadhalayat9-star/Autocad.git
   cd Autocad
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.
