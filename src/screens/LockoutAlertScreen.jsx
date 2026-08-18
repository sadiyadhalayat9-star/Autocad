import React from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  ShieldAlert,
  Key,
  Lock,
  MapPin,
  Clock,
  ArrowRight,
  X,
  AlertTriangle,
  Radio,
  CheckCircle,
  Car
} from 'lucide-react';

export const LockoutAlertScreen = () => {
  const {
    hardware,
    location,
    vehicle,
    setCurrentScreen,
    setLockoutAlertDismissed,
    confirmAssistanceRequest
  } = useAutoGuard();

  const handleRequestAssistance = () => {
    confirmAssistanceRequest(); // proceeds to OTP screen & logs event
  };

  const handleDismiss = () => {
    setLockoutAlertDismissed(true);
    setCurrentScreen('dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      
      {/* Alert Header Card */}
      <div className="glass-panel-danger rounded-3xl p-6 sm:p-8 border-2 border-rose-500/50 shadow-2xl space-y-6">
        
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-4 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-bounce">
              <ShieldAlert className="w-10 h-10" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-0.5 text-xs font-mono font-extrabold uppercase tracking-widest bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full">
                  LOCKOUT ALERT TRIGGERED
                </span>
                <span className="text-xs font-mono text-rose-300 flex items-center space-x-1">
                  <Radio className="w-3 h-3 text-rose-400 animate-pulse" />
                  <span>LIVE SENSOR</span>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Key Left Inside Locked Vehicle
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                AutoGuard sensors confirm key signal inside cabin with door latch in locked position.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Telemetry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Cabin Proximity Sensor</span>
              <Key className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-lg font-bold font-mono text-amber-300">KEY DETECTED</p>
            <p className="text-[11px] text-slate-500">RFID Signal Proximity: High (-42 dBm)</p>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Physical Door Latch</span>
              <Lock className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-lg font-bold font-mono text-rose-300">DOOR LOCKED</p>
            <p className="text-[11px] text-slate-500">Servo Motor Angle: 0° (Engaged)</p>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Vehicle Location</span>
              <MapPin className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-sm font-bold text-white truncate">{location.address}</p>
            <p className="text-[11px] text-slate-500 font-mono">GPS Lat: {location.lat}, Lng: {location.lng}</p>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Time of Detection</span>
              <Clock className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-sm font-bold font-mono text-white">
              {new Date(hardware.lastUpdated).toLocaleString()}
            </p>
            <p className="text-[11px] text-slate-500">Vehicle: {vehicle.make} {vehicle.model} ({vehicle.licensePlate})</p>
          </div>

        </div>

        {/* REQUIRED TWO ACTION BUTTONS */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-slate-800">
          
          {/* Button 1: Request Assistance */}
          <button
            onClick={handleRequestAssistance}
            className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-rose-600/40 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
          >
            <span>Request Assistance</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Button 2: Dismiss */}
          <button
            onClick={handleDismiss}
            className="py-4 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-sm border border-slate-800 transition-all flex items-center justify-center space-x-2"
          >
            <X className="w-4 h-4 text-slate-400" />
            <span>Dismiss Alert</span>
          </button>

        </div>

      </div>

    </div>
  );
};
