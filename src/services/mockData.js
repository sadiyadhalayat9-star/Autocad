export const INITIAL_USER = {
  name: 'Alex Vance',
  email: 'alex.vance@autoguard.io',
  phone: '+1 (555) 019-2834',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
  otpPreference: 'SMS (+1 555-***-2834)',
  notifications: {
    lockoutAlerts: true,
    assistanceStatus: true,
    hardwareEvents: true,
    soundEffects: true,
  }
};

export const INITIAL_VEHICLE = {
  make: 'Tesla',
  model: 'Model 3 Performance',
  year: '2025',
  color: 'Stealth Grey',
  licensePlate: '7X-9942',
  vin: '5YJ3E1EA9PF884102',
  hardwareId: 'ESP32-AG-9842',
  esp32Ip: '192.168.1.120',
};

export const INITIAL_EMERGENCY_CONTACTS = [
  { id: '1', name: 'Sarah Vance', relation: 'Spouse', phone: '+1 (555) 018-4421', isPrimary: true },
  { id: '2', name: 'Roadside Assist 24/7', relation: 'Service Provider', phone: '+1 (800) 555-0199', isPrimary: false },
  { id: '3', name: 'David Vance', relation: 'Brother', phone: '+1 (555) 012-8833', isPrimary: false },
];

export const INITIAL_LOCATION = {
  lat: 37.7749,
  lng: -122.4194,
  address: '742 Market St, San Francisco, CA 94103',
  gpsStatus: 'AVAILABLE', // AVAILABLE | OFFLINE | UNAVAILABLE
  lastUpdated: new Date().toISOString(),
  satellites: 9,
  altitude: 14.2,
};

export const INITIAL_HARDWARE_STATE = {
  keyDetectedInside: false,
  doorLocked: true,
  deviceConnected: true,
  batteryLevel: 92,
  servoAngle: 0, // 0 = Locked, 90 = Unlocked
  isServoMoving: false,
  lastUpdated: new Date().toISOString(),
  signalStrength: -64, // dBm
};

export const INITIAL_HISTORY_EVENTS = [
  {
    id: 'evt-101',
    timestamp: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    eventType: 'Vehicle Unlocked',
    status: 'Success',
    details: 'Remote door unlock executed via verified OTP session.',
    location: '742 Market St, San Francisco, CA',
    icon: 'Unlock'
  },
  {
    id: 'evt-100',
    timestamp: new Date(Date.now() - 3600000 * 24 * 2 - 120000).toISOString(),
    eventType: 'OTP Verified',
    status: 'Success',
    details: 'Identity verified via emergency OTP challenge (Pass code: 123456).',
    location: '742 Market St, San Francisco, CA',
    icon: 'ShieldCheck'
  },
  {
    id: 'evt-99',
    timestamp: new Date(Date.now() - 3600000 * 24 * 2 - 300000).toISOString(),
    eventType: 'Assistance Requested',
    status: 'Active',
    details: 'Emergency assistance request broadcasted to owner emergency contact list.',
    location: '742 Market St, San Francisco, CA',
    icon: 'AlertTriangle'
  },
  {
    id: 'evt-98',
    timestamp: new Date(Date.now() - 3600000 * 24 * 2 - 450000).toISOString(),
    eventType: 'Lockout Detected',
    status: 'Alert',
    details: 'ESP32 hardware sensor trigger: Key detected inside cabin while door lock latch engaged.',
    location: '742 Market St, San Francisco, CA',
    icon: 'Key'
  }
];
