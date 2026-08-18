import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  ShieldAlert,
  MapPin,
  UserCheck,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Send,
  Car,
  Clock,
  Key
} from 'lucide-react';

export const AssistanceScreen = () => {
  const {
    hardware,
    location,
    vehicle,
    user,
    emergencyContacts,
    setCurrentScreen,
    logEvent
  } = useAutoGuard();

  const [isRequestSent, setIsRequestSent] = useState(false);

  const handleConfirmRequest = () => {
    setIsRequestSent(true);
    logEvent('Assistance Requested', 'Active', 'Emergency lockout assistance dispatch broadcasted to emergency contacts.');
  };

  const handleProceedToOtp = () => {
    setCurrentScreen('otp');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-500/30 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full">
              STEP 2 OF 4 — EMERGENCY DISPATCH
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Emergency Assistance Request
            </h1>
            <p className="text-xs text-slate-300">
              Confirm your request to authorize identity verification and unlock dispatch.
            </p>
          </div>
        </div>

        {/* 1. Problem Detected Summary */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            1. Incident & Problem Summary
          </h3>
          <div className="flex items-center space-x-3 text-xs">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-white">Vehicle Key Lockout Event</p>
              <p className="text-slate-400 text-[11px]">
                Key inside cabin • Door locked • Vehicle: {vehicle.make} {vehicle.model} ({vehicle.licensePlate})
              </p>
            </div>
          </div>
        </div>

        {/* 2. Vehicle Location Details */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            2. Vehicle Location Telemetry
          </h3>
          <div className="flex items-start space-x-3 text-xs">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 mt-0.5">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-white">{location.address}</p>
              <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-mono mt-1">
                <span>GPS Status: {location.gpsStatus}</span>
                <span>Satellites: {location.satellites}</span>
                <span>Updated: {new Date(location.lastUpdated).toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Authorized Helper / Owner Info */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            3. Authorized Owner & Emergency Helper Contacts
          </h3>
          
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center font-bold text-cyan-300">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-white">{user.name} (Vehicle Owner)</p>
                <p className="text-[11px] text-slate-400 font-mono">{user.phone} • {user.email}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full">
              VERIFIED OWNER
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] text-slate-400 font-medium">Emergency Contacts to notify:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {emergencyContacts.map((contact) => (
                <div key={contact.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-200">{contact.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{contact.relation} • {contact.phone}</p>
                  </div>
                  <PhoneCall className="w-3.5 h-3.5 text-cyan-400" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Mandatory Confirmation State or Action Button */}
        <div className="pt-2">
          {!isRequestSent ? (
            <button
              onClick={handleConfirmRequest}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-black font-extrabold text-base shadow-xl shadow-cyan-500/30 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>Confirm Assistance Request</span>
            </button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-center space-y-2 animate-fadeIn">
                <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400 mb-1">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-emerald-300">
                  Assistance Request Sent ✓
                </h3>
                <p className="text-xs text-slate-300">
                  Emergency dispatch notification broadcasted to your emergency contacts. Proceeding to identity verification.
                </p>
              </div>

              <button
                onClick={handleProceedToOtp}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-extrabold text-base shadow-xl shadow-emerald-500/30 hover:brightness-110 transition-all flex items-center justify-center space-x-2"
              >
                <span>Proceed to OTP Verification</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
