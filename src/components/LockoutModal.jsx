import React from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  AlertTriangle,
  Key,
  Lock,
  MapPin,
  Clock,
  ArrowRight,
  X,
  ShieldAlert
} from 'lucide-react';

export const LockoutModal = () => {
  const {
    hardware,
    location,
    lockoutAlertDismissed,
    setLockoutAlertDismissed,
    setCurrentScreen,
    currentScreen
  } = useAutoGuard();

  // Show if Key is inside + Door locked + Alert not dismissed + Not already on alert/assistance screen
  const isLockoutActive = hardware.keyDetectedInside && hardware.doorLocked;
  if (!isLockoutActive || lockoutAlertDismissed) return null;

  const handleRequestAssistance = () => {
    setCurrentScreen('alert');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-panel-danger rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-rose-500/50 space-y-6">
        
        {/* Top Warning Pulse Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-bounce">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase font-bold tracking-widest bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full">
                CRITICAL WARNING
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
                KEY-LOCKOUT DETECTED!
              </h2>
            </div>
          </div>
          <button
            onClick={() => setLockoutAlertDismissed(true)}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900/60 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Telemetry Summary Cards */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          
          <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
            <Key className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400">Key Sensor</p>
              <p className="font-bold text-amber-300 font-mono">INSIDE CABIN</p>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
            <Lock className="w-5 h-5 text-rose-400 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-400">Door Latch</p>
              <p className="font-bold text-rose-300 font-mono">LOCKED</p>
            </div>
          </div>

        </div>

        {/* Location & Time Info */}
        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-xs">
          <div className="flex items-center space-x-2 text-slate-300">
            <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="truncate font-medium">{location.address}</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-400 font-mono text-[11px]">
            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Detected at: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Your vehicle keys have been left inside the locked vehicle cabin. Request emergency assistance to authorize identity verification and trigger physical remote unlock.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handleRequestAssistance}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white font-bold text-sm shadow-xl shadow-rose-600/40 hover:brightness-110 transition-all flex items-center justify-center space-x-2"
          >
            <span>Request Assistance Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setLockoutAlertDismissed(true)}
            className="py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-semibold text-xs border border-slate-800 transition-all"
          >
            Dismiss Alert
          </button>
        </div>

      </div>
    </div>
  );
};
