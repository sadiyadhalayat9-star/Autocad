import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  Settings,
  User,
  Car,
  PhoneCall,
  Shield,
  Bell,
  MapPin,
  Info,
  Cpu,
  Plus,
  Trash2,
  CheckCircle,
  Save,
  Radio,
  FileCode
} from 'lucide-react';

export const SettingsScreen = () => {
  const {
    user,
    setUser,
    vehicle,
    setVehicle,
    emergencyContacts,
    addEmergencyContact,
    removeEmergencyContact,
    location,
    toggleGpsStatus
  } = useAutoGuard();

  const [activeTab, setActiveTab] = useState('profile'); // profile | vehicle | contacts | security | notifications | location | about

  // Local Form States
  const [userName, setUserName] = useState(user.name);
  const [userPhone, setUserPhone] = useState(user.phone);
  const [userEmail, setUserEmail] = useState(user.email);

  const [make, setMake] = useState(vehicle.make);
  const [model, setModel] = useState(vehicle.model);
  const [plate, setPlate] = useState(vehicle.licensePlate);
  const [esp32Ip, setEsp32Ip] = useState(vehicle.esp32Ip);

  // New Emergency Contact input
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('Family');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setUser((prev) => ({ ...prev, name: userName, phone: userPhone, email: userEmail }));
    setVehicle((prev) => ({ ...prev, make, model, licensePlate: plate, esp32Ip }));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!newContactName || !newContactPhone) return;
    addEmergencyContact({ name: newContactName, phone: newContactPhone, relation: newContactRelation });
    setNewContactName('');
    setNewContactPhone('');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'vehicle', label: 'Vehicle Details', icon: Car },
    { id: 'contacts', label: 'Emergency Contacts', icon: PhoneCall },
    { id: 'security', label: 'OTP & Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'location', label: 'Location Settings', icon: MapPin },
    { id: 'about', label: 'About AutoGuard', icon: Info },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6 pb-24 md:pb-12">
      
      {/* Top Header */}
      <div className="glass-panel rounded-3xl p-5 border border-slate-800 flex items-center space-x-3">
        <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            System Settings & Hardware Config
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage profile, vehicle specs, emergency contacts, 2FA OTP parameters, and ESP32 IP endpoint.
          </p>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Left Vertical Sub-Nav */}
        <div className="glass-panel rounded-2xl p-2 border border-slate-800 space-y-1 h-fit">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Content Panel */}
        <div className="md:col-span-3 glass-panel-glow rounded-3xl p-6 border border-slate-800 space-y-6">
          
          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center space-x-2 animate-fadeIn">
              <CheckCircle className="w-4 h-4" />
              <span>Settings updated successfully!</span>
            </div>
          )}

          {/* 1. Profile Management */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Profile Management</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Mobile Phone (OTP Delivery)</label>
                  <input
                    type="tel"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 font-mono focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="py-2.5 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs shadow-md transition-all flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            </form>
          )}

          {/* 2. Vehicle Details & ESP32 IP */}
          {activeTab === 'vehicle' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Vehicle Details & Hardware Integration</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Make</label>
                  <input
                    type="text"
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Model</label>
                  <input
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">License Plate</label>
                  <input
                    type="text"
                    value={plate}
                    onChange={(e) => setPlate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 font-mono"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-cyan-400 font-bold">
                  <Cpu className="w-4 h-4" />
                  <span>Physical ESP32 Microcontroller IP Endpoint</span>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">ESP32 Local Network IP Address</label>
                  <input
                    type="text"
                    value={esp32Ip}
                    onChange={(e) => setEsp32Ip(e.target.value)}
                    placeholder="192.168.1.120"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-cyan-300 font-mono focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  HTTP REST endpoint will send POST requests to <code className="text-cyan-400 font-mono">http://{esp32Ip}/api/unlock</code>. If unreachable, the built-in simulator handles execution gracefully.
                </p>
              </div>

              <button
                type="submit"
                className="py-2.5 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs shadow-md transition-all flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Vehicle & Hardware Settings</span>
              </button>
            </form>
          )}

          {/* 3. Emergency Contacts */}
          {activeTab === 'contacts' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Emergency Contacts Manager</h3>
              
              <div className="space-y-2">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">{contact.name}</p>
                      <p className="text-[11px] text-slate-400 font-mono">{contact.relation} • {contact.phone}</p>
                    </div>
                    <button
                      onClick={() => removeEmergencyContact(contact.id)}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddContact} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <p className="font-bold text-cyan-400">Add New Emergency Contact</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newContactName}
                    onChange={(e) => setNewContactName(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={newContactPhone}
                    onChange={(e) => setNewContactPhone(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 font-mono"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Relation (e.g. Spouse)"
                    value={newContactRelation}
                    onChange={(e) => setNewContactRelation(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100"
                  />
                </div>
                <button
                  type="submit"
                  className="py-2 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Contact</span>
                </button>
              </form>
            </div>
          )}

          {/* 4. OTP / Security Settings */}
          {activeTab === 'security' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">OTP & Security Parameters</h3>
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Predefined Demo Pass Code</p>
                    <p className="text-[11px] text-slate-400">Static OTP for demonstration and test verification</p>
                  </div>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 font-mono font-bold border border-cyan-500/40 rounded-xl text-sm">
                    123456
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <div>
                    <p className="font-bold text-white">2FA OTP Expiry Timeout</p>
                    <p className="text-[11px] text-slate-400">Time window allowed before pass code invalidation</p>
                  </div>
                  <span className="font-mono text-slate-300">5 Minutes</span>
                </div>
              </div>
            </div>
          )}

          {/* 5. Notification Preferences */}
          {activeTab === 'notifications' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Notification Preferences</h3>
              <div className="space-y-3">
                {['Lockout Alert Push Notifications', 'Emergency Assistance SMS Broadcasting', 'Hardware Sensor Disconnect Warnings', 'Audio Alarm Sound Effects'].map((label, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="font-medium text-slate-200">{label}</span>
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-cyan-500 rounded" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Location Settings */}
          {activeTab === 'location' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">Location & GPS Configuration</h3>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Current GPS Signal State</p>
                    <p className="text-[11px] text-slate-400">{location.gpsStatus}</p>
                  </div>
                  <button
                    onClick={() => toggleGpsStatus(location.gpsStatus === 'AVAILABLE' ? 'OFFLINE' : 'AVAILABLE')}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-mono font-bold"
                  >
                    Toggle Offline
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 7. About AutoGuard Info Page */}
          {activeTab === 'about' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">About AutoGuard & Firmware Spec</h3>
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 leading-relaxed text-slate-300">
                <p className="font-bold text-white text-sm">AutoGuard Core Principle: Detect ➔ Verify ➔ Assist ➔ Unlock ➔ Record</p>
                <p>
                  AutoGuard is a complete hardware-software platform designed to prevent vehicle key lockouts. It combines cabin proximity sensors, microswitch door latches, 2FA OTP verification, emergency helper dispatch, and physical ESP32 servo motor actuation.
                </p>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-cyan-300 space-y-1">
                  <p className="font-bold text-white">ESP32 Pinout Wiring Reference:</p>
                  <p>• GPIO 18: Servo Motor Control Signal (SG90)</p>
                  <p>• GPIO 34: Key Proximity Sensor Input (Active HIGH)</p>
                  <p>• GPIO 35: Door Latch Switch Input (Active LOW when locked)</p>
                  <p>• GPIO 2: Status Indicator LED</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
