import React from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  ShieldAlert,
  Key,
  Lock,
  Unlock,
  Wifi,
  WifiOff,
  Battery,
  MapPin,
  Clock,
  Car,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  RefreshCw,
  Sliders,
  CheckCircle2
} from 'lucide-react';

export const DashboardScreen = () => {
  const {
    hardware,
    location,
    vehicle,
    setCurrentScreen,
    triggerLockoutAlert,
    isAssistanceRequested
  } = useAutoGuard();

  const isLockoutActive = hardware.keyDetectedInside && hardware.doorLocked;

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6 pb-24 md:pb-12">
      
      {/* Top Banner Alert (If lockout condition detected) */}
      {isLockoutActive ? (
        <div className="glass-panel-danger rounded-3xl p-5 sm:p-6 border-2 border-rose-500/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse-slow">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase font-bold tracking-widest bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full">
                  LOCKOUT ALERT
                </span>
                <span className="text-xs text-rose-300 font-mono">
                  {new Date(hardware.lastUpdated).toLocaleTimeString()}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-white mt-1">
                Vehicle Key Detected Inside Cabin!
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Door is locked with key inside. Initiate emergency assistance flow to authorize remote unlock.
              </p>
            </div>
          </div>
          
          <button
            onClick={() => setCurrentScreen('alert')}
            className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white font-bold text-sm shadow-lg shadow-rose-600/30 hover:brightness-110 transition-all flex items-center justify-center space-x-2 shrink-0"
          >
            <span>Resolve Lockout Alert</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Normal Standby Status Header */
        <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30">
              <Car className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-bold text-white">
                  {vehicle.make} {vehicle.model}
                </h2>
                <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold bg-slate-800 text-cyan-400 border border-slate-700 rounded-full">
                  {vehicle.licensePlate}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                VIN: {vehicle.vin} • Hardware ID: {vehicle.hardwareId}
              </p>
            </div>
          </div>

          {/* Quick Hardware Simulator Trigger button */}
          <button
            onClick={triggerLockoutAlert}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-300 hover:text-rose-300 font-semibold text-xs border border-slate-800 hover:border-rose-500/40 transition-all flex items-center space-x-2"
          >
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Simulate Lockout Event</span>
          </button>
        </div>
      )}

      {/* 4 Core Telemetry Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* 1. Connection Status */}
        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Hardware Connection</span>
            {hardware.deviceConnected ? (
              <Wifi className="w-4 h-4 text-emerald-400" />
            ) : (
              <WifiOff className="w-4 h-4 text-rose-400" />
            )}
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className={`text-xl font-extrabold font-mono ${
                hardware.deviceConnected ? 'text-emerald-400' : 'text-rose-400'
              }`}>
                {hardware.deviceConnected ? 'CONNECTED' : 'DISCONNECTED'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              ESP32 ({vehicle.esp32Ip}) • {hardware.signalStrength} dBm
            </p>
          </div>
        </div>

        {/* 2. Key Presence Status */}
        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Key Cabin Proximity</span>
            <Key className={`w-4 h-4 ${hardware.keyDetectedInside ? 'text-amber-400' : 'text-emerald-400'}`} />
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className={`text-xl font-extrabold font-mono ${
                hardware.keyDetectedInside ? 'text-amber-400' : 'text-emerald-400'
              }`}>
                {hardware.keyDetectedInside ? 'DETECTED INSIDE' : 'OUTSIDE / SAFE'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              RFID Cabin Proximity Sensor Active
            </p>
          </div>
        </div>

        {/* 3. Door Lock Latch Status */}
        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Door Latch Status</span>
            {hardware.doorLocked ? (
              <Lock className="w-4 h-4 text-rose-400" />
            ) : (
              <Unlock className="w-4 h-4 text-emerald-400" />
            )}
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className={`text-xl font-extrabold font-mono ${
                hardware.doorLocked ? 'text-rose-400' : 'text-emerald-400'
              }`}>
                {hardware.doorLocked ? 'LOCKED' : 'UNLOCKED'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Servo Angle: {hardware.servoAngle}°
            </p>
          </div>
        </div>

        {/* 4. Device Battery Level */}
        <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>ESP32 Battery & Power</span>
            <Battery className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-xl font-extrabold font-mono text-cyan-400">
                {hardware.batteryLevel}%
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">VOLTAGE OK</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Updated: {new Date(hardware.lastUpdated).toLocaleTimeString()}
            </p>
          </div>
        </div>

      </div>

      {/* Primary Emergency Action Section */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-500/30 text-center space-y-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <ShieldAlert className="w-64 h-64 text-cyan-400" />
        </div>

        <div className="max-w-xl mx-auto space-y-2">
          <span className="px-3 py-1 text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full inline-block">
            EMERGENCY PROTOCOL ACTIVE
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Need Emergency Vehicle Access?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            If your keys are locked inside or you require authorized remote entry, tap below to dispatch assistance and begin 2FA OTP verification.
          </p>
        </div>

        {/* PRIMARY CTA BUTTON REQUIRED BY SPEC */}
        <div className="pt-2 max-w-md mx-auto">
          <button
            onClick={() => {
              if (isLockoutActive) {
                setCurrentScreen('alert');
              } else {
                setCurrentScreen('assistance');
              }
            }}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-black font-extrabold text-base sm:text-lg shadow-2xl shadow-cyan-500/30 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center space-x-3 pulse-ripple"
          >
            <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
            <span>REQUEST EMERGENCY ASSISTANCE</span>
          </button>
        </div>

        <p className="text-[11px] text-slate-400 font-mono">
          Protocol: Detect ➔ Verify (OTP) ➔ Assist ➔ Unlock (ESP32 Servo) ➔ Record
        </p>
      </div>

      {/* Location Preview Card */}
      <div className="glass-panel rounded-3xl p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-slate-900 text-cyan-400 border border-slate-800">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-bold text-white">Vehicle Location Status</h4>
              <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full ${
                location.gpsStatus === 'AVAILABLE'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
              }`}>
                {location.gpsStatus === 'AVAILABLE' ? 'LIVE GPS' : 'CACHED / OFFLINE'}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 font-mono">{location.address}</p>
          </div>
        </div>

        <button
          onClick={() => setCurrentScreen('location')}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 font-semibold text-xs border border-slate-800 transition-all flex items-center space-x-2 shrink-0"
        >
          <span>View Interactive Map</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
