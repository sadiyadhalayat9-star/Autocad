import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  Shield,
  Smartphone,
  Mail,
  Lock,
  User,
  Car,
  PhoneCall,
  ArrowRight,
  CheckCircle,
  Sparkles,
  KeyRound
} from 'lucide-react';

export const AuthScreen = () => {
  const { setIsAuthenticated, setUser, setVehicle, addEmergencyContact } = useAutoGuard();
  const [tab, setTab] = useState('login'); // login | register | setupVehicle
  
  // Login State
  const [loginMethod, setLoginMethod] = useState('mobile'); // mobile | email
  const [identifier, setIdentifier] = useState('+1 (555) 019-2834');
  const [password, setPassword] = useState('••••••••••••');
  const [isOtpSent, setIsOtpSent] = useState(false);

  // Registration Form State
  const [fullName, setFullName] = useState('Alex Vance');
  const [email, setEmail] = useState('alex.vance@autoguard.io');
  const [phone, setPhone] = useState('+1 (555) 019-2834');
  
  // Vehicle Form State
  const [make, setMake] = useState('Tesla');
  const [model, setModel] = useState('Model 3');
  const [plate, setPlate] = useState('7X-9942');
  
  // Emergency Contact Form State
  const [contactName, setContactName] = useState('Sarah Vance');
  const [contactPhone, setContactPhone] = useState('+1 (555) 018-4421');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setUser((prev) => ({ ...prev, name: fullName, email, phone }));
    setVehicle((prev) => ({ ...prev, make, model, licensePlate: plate }));
    if (contactName && contactPhone) {
      addEmergencyContact({ name: contactName, phone: contactPhone, relation: 'Primary Emergency Contact', isPrimary: true });
    }
    setIsAuthenticated(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      
      {/* Background Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md glass-panel-glow rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6 relative z-10">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-xl shadow-cyan-500/20">
            <Shield className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-400">
              AutoGuard Security
            </h1>
            <p className="text-xs text-slate-400 mt-1">Vehicle Key-Lockout Emergency & Remote Access</p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-900/80 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'login'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'register'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Register / Add Vehicle
          </button>
        </div>

        {/* 1. Login Form */}
        {tab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            
            {/* Login Toggle (Mobile or Email) */}
            <div className="flex items-center justify-center space-x-4 border-b border-slate-800 pb-3">
              <button
                type="button"
                onClick={() => setLoginMethod('mobile')}
                className={`flex items-center space-x-1.5 font-semibold ${
                  loginMethod === 'mobile' ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-500'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile OTP</span>
              </button>
              <button
                type="button"
                onClick={() => setLoginMethod('email')}
                className={`flex items-center space-x-1.5 font-semibold ${
                  loginMethod === 'email' ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-500'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Password</span>
              </button>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1.5">
                {loginMethod === 'mobile' ? 'Mobile Phone Number' : 'Email Address'}
              </label>
              <div className="relative">
                {loginMethod === 'mobile' ? (
                  <Smartphone className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                ) : (
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                )}
                <input
                  type={loginMethod === 'mobile' ? 'tel' : 'email'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-slate-100 focus:border-cyan-400 focus:outline-none font-mono"
                  required
                />
              </div>
            </div>

            {loginMethod === 'email' ? (
              <div>
                <label className="block text-slate-300 font-medium mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-slate-100 focus:border-cyan-400 focus:outline-none font-mono"
                    required
                  />
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center space-x-2 text-cyan-300">
                <KeyRound className="w-4 h-4 shrink-0" />
                <p className="text-[11px]">Instant Demo Mode: Click Sign In to enter dashboard.</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-extrabold text-sm shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all flex items-center justify-center space-x-2"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* 2. Registration & Vehicle Setup Form */}
        {tab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2 px-3 text-slate-100 focus:border-cyan-400 focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Mobile Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2 px-3 text-slate-100 focus:border-cyan-400 focus:outline-none font-mono"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2 px-3 text-slate-100 focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2 text-cyan-400 font-bold">
                <Car className="w-4 h-4" />
                <span>Vehicle Details</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Make (e.g. Tesla)"
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100"
                  required
                />
                <input
                  type="text"
                  placeholder="Model (e.g. Model 3)"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100"
                  required
                />
                <input
                  type="text"
                  placeholder="Plate (e.g. 7X-9942)"
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 font-mono"
                  required
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2 text-rose-400 font-bold">
                <PhoneCall className="w-4 h-4" />
                <span>Add Emergency Contact</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Contact Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100"
                />
                <input
                  type="tel"
                  placeholder="Contact Phone"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-extrabold text-sm shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all flex items-center justify-center space-x-2"
            >
              <span>Complete Setup & Sign In</span>
              <CheckCircle className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
