import React from 'react';
import { AutoGuardProvider, useAutoGuard } from './context/AutoGuardContext';
import { Navigation } from './components/Navigation';
import { HardwareSimulator } from './components/HardwareSimulator';
import { LockoutModal } from './components/LockoutModal';

import { AuthScreen } from './screens/AuthScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { LockoutAlertScreen } from './screens/LockoutAlertScreen';
import { AssistanceScreen } from './screens/AssistanceScreen';
import { OtpVerificationScreen } from './screens/OtpVerificationScreen';
import { UnlockVehicleScreen } from './screens/UnlockVehicleScreen';
import { LocationScreen } from './screens/LocationScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const MainContent = () => {
  const { currentScreen, isAuthenticated } = useAutoGuard();

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DashboardScreen />;
      case 'alert':
        return <LockoutAlertScreen />;
      case 'assistance':
        return <AssistanceScreen />;
      case 'otp':
        return <OtpVerificationScreen />;
      case 'unlock':
        return <UnlockVehicleScreen />;
      case 'location':
        return <LocationScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans">
      <Navigation />
      <main className="flex-1 relative">{renderScreen()}</main>
      <LockoutModal />
      <HardwareSimulator />
    </div>
  );
};

export function App() {
  return (
    <AutoGuardProvider>
      <MainContent />
    </AutoGuardProvider>
  );
}

export default App;
