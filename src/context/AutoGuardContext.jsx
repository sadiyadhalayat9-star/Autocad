import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_USER,
  INITIAL_VEHICLE,
  INITIAL_EMERGENCY_CONTACTS,
  INITIAL_LOCATION,
  INITIAL_HARDWARE_STATE,
  INITIAL_HISTORY_EVENTS
} from '../services/mockData';
import { HardwareService } from '../services/hardwareService';

const AutoGuardContext = createContext();

export const AutoGuardProvider = ({ children }) => {
  // Navigation & Authentication
  const [currentScreen, setCurrentScreen] = useState('dashboard'); // auth | dashboard | alert | assistance | otp | unlock | location | history | settings
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // User & Vehicle Settings
  const [user, setUser] = useState(INITIAL_USER);
  const [vehicle, setVehicle] = useState(INITIAL_VEHICLE);
  const [emergencyContacts, setEmergencyContacts] = useState(INITIAL_EMERGENCY_CONTACTS);

  // Telemetry & Hardware State
  const [hardware, setHardware] = useState(INITIAL_HARDWARE_STATE);
  const [location, setLocation] = useState(INITIAL_LOCATION);

  // History & Event Logs
  const [historyEvents, setHistoryEvents] = useState(INITIAL_HISTORY_EVENTS);

  // Active Flow State
  const [isAssistanceRequested, setIsAssistanceRequested] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [lockoutAlertDismissed, setLockoutAlertDismissed] = useState(false);
  const [isSimulatingApi, setIsSimulatingApi] = useState(false);

  // Automatically detect Lockout Condition: Key Inside + Door Locked
  useEffect(() => {
    if (hardware.keyDetectedInside && hardware.doorLocked && !lockoutAlertDismissed) {
      // Check if lockout log already added
      const lastEvent = historyEvents[0];
      if (!lastEvent || lastEvent.eventType !== 'Lockout Detected') {
        logEvent('Lockout Detected', 'Alert', 'Hardware sensors detected key inside vehicle while door latch is locked.');
      }
    }
  }, [hardware.keyDetectedInside, hardware.doorLocked]);

  // Append new event to chronological log
  const logEvent = (eventType, status, details) => {
    const newEvent = {
      id: `evt-${Date.now()}`,
      timestamp: new Date().toISOString(),
      eventType,
      status,
      details,
      location: location.address,
      icon: eventType.includes('Unlock') ? 'Unlock' : eventType.includes('OTP') ? 'ShieldCheck' : eventType.includes('Assistance') ? 'AlertTriangle' : 'Key'
    };
    setHistoryEvents((prev) => [newEvent, ...prev]);
  };

  // 1. Trigger Lockout Alert Modal / Screen
  const triggerLockoutAlert = () => {
    setHardware((prev) => ({ ...prev, keyDetectedInside: true, doorLocked: true }));
    setLockoutAlertDismissed(false);
    setCurrentScreen('alert');
  };

  // 2. Request Emergency Assistance
  const confirmAssistanceRequest = () => {
    setIsAssistanceRequested(true);
    logEvent('Assistance Requested', 'Active', 'Emergency lockout assistance dispatch confirmed by owner.');
    setCurrentScreen('otp');
  };

  // 3. Verify OTP
  const verifyOtp = (code) => {
    if (code === '123456') {
      setIsOtpVerified(true);
      logEvent('OTP Verified', 'Success', 'Identity verified via 2FA pass code 123456.');
      return true;
    }
    return false;
  };

  // 4. Perform Remote Vehicle Unlock (Hardware Servo Trigger)
  const unlockVehicle = async () => {
    setIsSimulatingApi(true);
    setHardware((prev) => ({ ...prev, isServoMoving: true }));

    try {
      const result = await HardwareService.sendUnlockCommand(vehicle.esp32Ip, true);
      
      setHardware((prev) => ({
        ...prev,
        doorLocked: false,
        servoAngle: 90,
        isServoMoving: false,
        keyDetectedInside: false, // Key retrievable once unlocked
        lastUpdated: new Date().toISOString()
      }));

      logEvent('Vehicle Unlocked', 'Success', 'Door latch physically released by ESP32 Servo Motor (90°).');
      setIsSimulatingApi(false);
      return result;
    } catch (err) {
      setHardware((prev) => ({ ...prev, isServoMoving: false }));
      setIsSimulatingApi(false);
      throw err;
    }
  };

  // Toggle Hardware Simulator Inputs
  const updateHardwareState = (updates) => {
    setHardware((prev) => ({
      ...prev,
      ...updates,
      lastUpdated: new Date().toISOString()
    }));
  };

  // Toggle GPS / Network Offline Mode
  const toggleGpsStatus = (newStatus) => {
    setLocation((prev) => ({
      ...prev,
      gpsStatus: newStatus,
      lastUpdated: new Date().toISOString()
    }));
  };

  // Emergency Contacts Helper
  const addEmergencyContact = (contact) => {
    const newContact = { ...contact, id: `c-${Date.now()}` };
    setEmergencyContacts((prev) => [...prev, newContact]);
  };

  const removeEmergencyContact = (id) => {
    setEmergencyContacts((prev) => prev.filter((c) => c.id !== id));
  };

  // Reset Lockout Flow State
  const resetLockoutFlow = () => {
    setIsAssistanceRequested(false);
    setIsOtpVerified(false);
    setLockoutAlertDismissed(false);
  };

  return (
    <AutoGuardContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        isAuthenticated,
        setIsAuthenticated,
        user,
        setUser,
        vehicle,
        setVehicle,
        emergencyContacts,
        addEmergencyContact,
        removeEmergencyContact,
        hardware,
        updateHardwareState,
        location,
        setLocation,
        toggleGpsStatus,
        historyEvents,
        logEvent,
        isAssistanceRequested,
        isOtpVerified,
        lockoutAlertDismissed,
        setLockoutAlertDismissed,
        triggerLockoutAlert,
        confirmAssistanceRequest,
        verifyOtp,
        unlockVehicle,
        isSimulatingApi,
        resetLockoutFlow
      }}
    >
      {children}
    </AutoGuardContext.Provider>
  );
};

export const useAutoGuard = () => useContext(AutoGuardContext);
