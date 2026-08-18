import React from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  Shield,
  LayoutDashboard,
  MapPin,
  History,
  Settings,
  Cpu,
  Battery,
  Wifi,
  WifiOff,
  AlertOctagon,
  LogOut,
  UserCheck
} from 'lucide-react';

export const Navigation = () => {
  const { currentScreen, setCurrentScreen, hardware, location, isAuthenticated, setIsAuthenticated } = useAutoGuard();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'location', label: 'Location', icon: MapPin },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (!isAuthenticated) return null;

  return (
    <>
      {/* Top Main Navigation Bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo & Status */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentScreen('dashboard')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
              <Shield className="w-5 h-5 text-black stroke-[2.5]" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-extrabold text-lg tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-cyan-400">
                  AUTOGUARD
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase font-bold tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full">
                  PRO v2.5
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Smart Key-Lockout Protection</p>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-md shadow-cyan-500/20 font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Live Telemetry Status Pills */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* ESP32 Hardware Connection Pill */}
            <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${
              hardware.deviceConnected
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
            }`}>
              {hardware.deviceConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline text-[11px]">
                {hardware.deviceConnected ? 'ESP32 ONLINE' : 'DISCONNECTED'}
              </span>
            </div>

            {/* Battery Indicator */}
            <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300">
              <Battery className={`w-3.5 h-3.5 ${hardware.batteryLevel > 20 ? 'text-emerald-400' : 'text-rose-400'}`} />
              <span className="text-[11px] font-bold">{hardware.batteryLevel}%</span>
            </div>

            {/* GPS Signal Status Pill */}
            <div className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-mono border ${
              location.gpsStatus === 'AVAILABLE'
                ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
            }`}>
              <MapPin className="w-3 h-3" />
              <span className="hidden lg:inline">{location.gpsStatus === 'AVAILABLE' ? 'GPS LIVE' : 'GPS OFFLINE'}</span>
            </div>

            {/* Auth logout button */}
            <button
              onClick={() => setIsAuthenticated(false)}
              title="Sign Out"
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-800 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-slate-800 px-2 py-2">
        <div className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-medium tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
