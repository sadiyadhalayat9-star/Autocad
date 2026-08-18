import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  Cpu,
  Key,
  Lock,
  Unlock,
  Battery,
  Wifi,
  WifiOff,
  Gauge,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Play,
  RotateCcw,
  Sliders,
  CheckCircle2
} from 'lucide-react';

export const HardwareSimulator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    hardware,
    updateHardwareState,
    location,
    toggleGpsStatus,
    triggerLockoutAlert,
    resetLockoutFlow
  } = useAutoGuard();

  const handleSimulateLockout = () => {
    resetLockoutFlow();
    triggerLockoutAlert();
  };

  const handleResetLock = () => {
    updateHardwareState({
      keyDetectedInside: false,
      doorLocked: true,
      servoAngle: 0,
      isServoMoving: false
    });
    resetLockoutFlow();
  };

  return (
    <div className="fixed bottom-16 md:bottom-6 right-4 z-50 transition-all duration-300 max-w-sm w-full">
      
      {/* Floating Toggle Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-cyan-500/40 text-cyan-400 font-mono text-xs font-semibold shadow-2xl shadow-cyan-500/20 hover:border-cyan-400 transition-all w-full justify-between backdrop-blur-xl"
        >
          <div className="flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="font-bold tracking-wide">ESP32 HARDWARE DOCK</span>
            <span className={`px-2 py-0.5 text-[9px] rounded-full font-bold ${
              hardware.keyDetectedInside && hardware.doorLocked
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
            }`}>
              {hardware.keyDetectedInside && hardware.doorLocked ? 'LOCKOUT!' : 'STANDBY'}
            </span>
          </div>
          {isOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronUp className="w-4 h-4 text-slate-400" />}
        </button>
      </div>

      {/* Expanded Control Drawer */}
      {isOpen && (
        <div className="mt-2 glass-panel-glow p-4 rounded-2xl border border-slate-700/80 shadow-2xl space-y-4 max-h-[80vh] overflow-y-auto">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center space-x-2 text-slate-300">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                Physical Hardware Controls
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500">Board: ESP32-WROOM-32</span>
          </div>

          {/* Preset Quick Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleSimulateLockout}
              className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 text-white font-bold text-xs shadow-lg shadow-rose-600/30 hover:from-rose-500 hover:to-red-600 transition-all"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Trigger Lockout</span>
            </button>
            <button
              onClick={handleResetLock}
              className="flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Latch</span>
            </button>
          </div>

          {/* Sensor 1: Key Presence RFID/Cabin Sensor */}
          <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Key className={`w-4 h-4 ${hardware.keyDetectedInside ? 'text-amber-400' : 'text-slate-500'}`} />
                <span className="text-xs font-medium text-slate-300">Key Sensor (GPIO 34)</span>
              </div>
              <button
                onClick={() => updateHardwareState({ keyDetectedInside: !hardware.keyDetectedInside })}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  hardware.keyDetectedInside
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {hardware.keyDetectedInside ? 'INSIDE CABIN' : 'NOT DETECTED'}
              </button>
            </div>
            <p className="text-[10px] text-slate-500">Simulates RFID/RSSI key proximity inside vehicle cabin</p>
          </div>

          {/* Sensor 2: Door Microswitch Latch */}
          <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {hardware.doorLocked ? <Lock className="w-4 h-4 text-rose-400" /> : <Unlock className="w-4 h-4 text-emerald-400" />}
                <span className="text-xs font-medium text-slate-300">Door Latch (GPIO 35)</span>
              </div>
              <button
                onClick={() => updateHardwareState({ doorLocked: !hardware.doorLocked, servoAngle: !hardware.doorLocked ? 0 : 90 })}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  hardware.doorLocked
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}
              >
                {hardware.doorLocked ? 'LOCKED' : 'UNLOCKED'}
              </button>
            </div>
            <p className="text-[10px] text-slate-500">Simulates physical door latch switch sensor</p>
          </div>

          {/* Servo Motor Physical Meter Gauge */}
          <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-slate-300">
                <Gauge className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold">Servo Motor (GPIO 18)</span>
              </div>
              <span className="font-mono text-cyan-400 font-bold">{hardware.servoAngle}°</span>
            </div>
            {/* Visual Arc / Slider Indicator */}
            <div className="relative w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div
                className={`h-full transition-all duration-700 ${
                  hardware.servoAngle > 45
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                    : 'bg-gradient-to-r from-rose-500 to-amber-500'
                }`}
                style={{ width: `${(hardware.servoAngle / 90) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>0° (Engaged/Locked)</span>
              <span>90° (Release/Unlocked)</span>
            </div>
          </div>

          {/* Network & Battery Toggles */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => updateHardwareState({ deviceConnected: !hardware.deviceConnected })}
              className={`p-2 rounded-xl flex items-center justify-between border font-mono text-[11px] ${
                hardware.deviceConnected
                  ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                  : 'bg-rose-950/40 border-rose-800 text-rose-300'
              }`}
            >
              <span>{hardware.deviceConnected ? 'ESP32 Wi-Fi' : 'Offline'}</span>
              {hardware.deviceConnected ? <Wifi className="w-3.5 h-3.5 text-emerald-400" /> : <WifiOff className="w-3.5 h-3.5 text-rose-400" />}
            </button>

            <button
              onClick={() => toggleGpsStatus(location.gpsStatus === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE')}
              className={`p-2 rounded-xl flex items-center justify-between border font-mono text-[11px] ${
                location.gpsStatus === 'AVAILABLE'
                  ? 'bg-cyan-950/40 border-cyan-800 text-cyan-300'
                  : 'bg-amber-950/40 border-amber-800 text-amber-300'
              }`}
            >
              <span>{location.gpsStatus === 'AVAILABLE' ? 'GPS Signal' : 'GPS Offline'}</span>
              <span className="font-bold text-[10px]">{location.gpsStatus === 'AVAILABLE' ? 'ONLINE' : 'CACHED'}</span>
            </button>
          </div>

          <p className="text-[10px] text-slate-500 text-center italic">
            ESP32 Microcontroller Live Interactive API & Sensor Simulator
          </p>

        </div>
      )}

    </div>
  );
};
