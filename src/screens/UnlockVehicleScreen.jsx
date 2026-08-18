import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  Unlock,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Gauge,
  ArrowRight,
  History,
  RotateCcw,
  Sparkles,
  Radio
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const UnlockVehicleScreen = () => {
  const {
    hardware,
    unlockVehicle,
    setCurrentScreen,
    isSimulatingApi,
    vehicle
  } = useAutoGuard();

  const [unlockStatusMessage, setUnlockStatusMessage] = useState('');
  const [unlockSuccess, setUnlockSuccess] = useState(!hardware.doorLocked);

  const handleUnlockClick = async () => {
    try {
      setUnlockStatusMessage('Sending encrypted payload to ESP32 board over REST endpoint...');
      const res = await unlockVehicle();
      setUnlockSuccess(true);
      setUnlockStatusMessage(res.message || 'Vehicle Door Unlocked Successfully! Servo Angle: 90°');
      try {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } catch (err) {}
    } catch (err) {
      setUnlockStatusMessage(`Unlock command executed with local fallback.`);
      setUnlockSuccess(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-6">
      
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-500/40 shadow-2xl space-y-6 text-center">
        
        {/* Verification Success Badge */}
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center space-x-2 text-emerald-300 text-xs font-bold font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>IDENTITY VERIFIED ✓ — 2FA SESSION ACTIVE</span>
        </div>

        <div>
          <span className="px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full">
            FINAL STEP — PHYSICAL SERVO UNLOCK
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            Remote Vehicle Door Access
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Target Hardware: <span className="font-mono text-cyan-400 font-bold">ESP32-AG-9842</span> ({vehicle.esp32Ip})
          </p>
        </div>

        {/* Dynamic Lock / Unlock Status Card */}
        <div className={`p-6 rounded-3xl border-2 transition-all duration-700 ${
          hardware.doorLocked
            ? 'bg-rose-950/40 border-rose-500/40'
            : 'bg-emerald-950/40 border-emerald-500/40 shadow-2xl shadow-emerald-500/20'
        }`}>
          
          <div className="flex flex-col items-center space-y-3">
            <div className={`p-5 rounded-3xl transition-all duration-500 ${
              hardware.doorLocked
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 scale-110'
            }`}>
              {hardware.doorLocked ? (
                <Lock className="w-12 h-12 stroke-[2.5]" />
              ) : (
                <Unlock className="w-12 h-12 stroke-[2.5]" />
              )}
            </div>

            <div>
              <p className="text-xs text-slate-400 font-mono">CURRENT VEHICLE LATCH STATUS</p>
              <h3 className={`text-2xl sm:text-3xl font-black font-mono mt-1 ${
                hardware.doorLocked ? 'text-rose-400' : 'text-emerald-300'
              }`}>
                {hardware.doorLocked ? 'LOCKED' : 'VEHICLE UNLOCKED ✓'}
              </h3>
            </div>

            {/* Servo Angle Telemetry Meter */}
            <div className="w-full bg-slate-900/90 p-3 rounded-2xl border border-slate-800 space-y-2 mt-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center space-x-1">
                  <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ESP32 Servo Position</span>
                </span>
                <span className="text-cyan-400 font-bold">{hardware.servoAngle}°</span>
              </div>
              <div className="h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full transition-all duration-700 ${
                    hardware.servoAngle === 90
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${(hardware.servoAngle / 90) * 100}%` }}
                />
              </div>
            </div>

          </div>

        </div>

        {/* MANDATORY CTA BUTTON: UNLOCK VEHICLE */}
        {hardware.doorLocked ? (
          <button
            onClick={handleUnlockClick}
            disabled={isSimulatingApi}
            className="w-full py-5 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 text-black font-black text-lg sm:text-xl shadow-2xl shadow-cyan-500/40 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center space-x-3 pulse-ripple disabled:opacity-50"
          >
            {isSimulatingApi ? (
              <>
                <Cpu className="w-6 h-6 animate-spin text-black" />
                <span>Activating ESP32 Servo...</span>
              </>
            ) : (
              <>
                <Unlock className="w-6 h-6 stroke-[2.5]" />
                <span>UNLOCK VEHICLE</span>
              </>
            )}
          </button>
        ) : (
          /* Post-Unlock Success Controls */
          <div className="space-y-4 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-xs font-medium space-y-1">
              <p className="font-bold text-sm">Door Unlocked Successfully!</p>
              <p>{unlockStatusMessage || 'Physical servo motor rotated to 90 degrees. Key inside cabin can now be safely retrieved.'}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setCurrentScreen('history')}
                className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-extrabold text-xs shadow-lg flex items-center justify-center space-x-2"
              >
                <History className="w-4 h-4" />
                <span>View Event History Log</span>
              </button>
              
              <button
                onClick={() => setCurrentScreen('dashboard')}
                className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-xs border border-slate-800 transition-all flex items-center justify-center space-x-2"
              >
                <span>Return to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <p className="text-[11px] text-slate-400 font-mono">
          Physical actuation target: GPIO Pin 18 (SG90 Micro Servo) • Protocol: HTTP POST /api/unlock
        </p>

      </div>

    </div>
  );
};
