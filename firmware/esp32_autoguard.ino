/*
 * AutoGuard ESP32 Firmware Sketch
 * Board: ESP32 Dev Module (WROOM-32)
 * Hardware Connections:
 *  - GPIO 18: Servo Signal PWM (SG90 Servo)
 *  - GPIO 34: Key Cabin Proximity Sensor (Digital / Analog RFID)
 *  - GPIO 35: Door Latch Microswitch Sensor (Active LOW when locked)
 *  - GPIO 2 : Onboard Status LED
 */

#include <WiFi.h>
#include <WebServer.h>
#include <ESP32Servo.h>
#include <ArduinoJson.h>

// Wi-Fi Access Point / Network Credentials
const char* ssid = "AutoGuard_Hotspot";
const char* password = "autoguardpass";

WebServer server(80);
Servo unlockServo;

const int SERVO_PIN = 18;
const int KEY_SENSOR_PIN = 34;
const int DOOR_SENSOR_PIN = 35;
const int LED_PIN = 2;

int currentServoAngle = 0; // 0 = Locked, 90 = Unlocked

void handleUnlock() {
  if (server.method() != HTTP_POST) {
    server.send(405, "application/json", "{\"error\":\"Method Not Allowed\"}");
    return;
  }

  String body = server.arg("plain");
  StaticJsonDocument<200> doc;
  DeserializationError err = deserializeJson(doc, body);

  Serial.println("[AutoGuard ESP32] Received Unlock Request!");
  
  // Actuate Servo Motor to 90 degrees
  unlockServo.write(90);
  currentServoAngle = 90;
  digitalWrite(LED_PIN, HIGH);
  delay(1000);

  StaticJsonDocument<200> res;
  res["success"] = true;
  res["servoAngle"] = 90;
  res["doorStatus"] = "UNLOCKED";
  res["message"] = "Physical ESP32 Servo Actuated to 90 degrees.";

  String responseStr;
  serializeJson(res, responseStr);
  server.send(200, "application/json", responseStr);
}

void handleStatus() {
  bool keyInside = digitalRead(KEY_SENSOR_PIN) == HIGH;
  bool doorLocked = digitalRead(DOOR_SENSOR_PIN) == LOW;

  StaticJsonDocument<300> res;
  res["deviceConnected"] = true;
  res["keyDetectedInside"] = keyInside;
  res["doorLocked"] = doorLocked;
  res["servoAngle"] = currentServoAngle;
  res["batteryLevel"] = 95;

  String responseStr;
  serializeJson(res, responseStr);
  server.send(200, "application/json", responseStr);
}

void setup() {
  Serial.begin(115200);
  pinMode(KEY_SENSOR_PIN, INPUT);
  pinMode(DOOR_SENSOR_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);

  // Initialize Servo
  ESP32PWM::allocateTimer(0);
  unlockServo.setPeriodHertz(50);
  unlockServo.attach(SERVO_PIN, 500, 2400);
  unlockServo.write(0); // Default locked position

  // Start Wi-Fi
  WiFi.softAP(ssid, password);
  IPAddress IP = WiFi.softAPIP();
  Serial.print("[AutoGuard ESP32] AP IP Address: ");
  Serial.println(IP);

  // API Endpoints
  server.on("/api/unlock", HTTP_POST, handleUnlock);
  server.on("/api/status", HTTP_GET, handleStatus);
  server.begin();
  Serial.println("[AutoGuard ESP32] HTTP Server Ready.");
}

void loop() {
  server.handleClient();
}
