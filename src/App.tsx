import { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { MedicationScreen } from './components/MedicationScreen';
import { ReportsScreen } from './components/ReportsScreen';
import { SupportNetworkScreen } from './components/SupportNetworkScreen';
import { PrivacyScreen } from './components/PrivacyScreen';
import { CommunityScreen } from './components/CommunityScreen';
import { BottomNavigation } from './components/BottomNavigation';
import { Header } from './components/Header';

export type Screen = 'home' | 'medication' | 'reports' | 'support' | 'privacy' | 'community';
export type UserMode = 'elderly' | 'caregiver';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [userMode, setUserMode] = useState<UserMode>('elderly');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} userMode={userMode} />;
      case 'medication':
        return <MedicationScreen userMode={userMode} />;
      case 'reports':
        return <ReportsScreen userMode={userMode} />;
      case 'support':
        return <SupportNetworkScreen userMode={userMode} />;
      case 'privacy':
        return <PrivacyScreen />;
      case 'community':
        return <CommunityScreen userMode={userMode} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} userMode={userMode} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto">
      <Header onNavigate={setCurrentScreen} userMode={userMode} onToggleMode={setUserMode} />
      
      <main className="flex-1 pb-24 overflow-y-auto">
        {renderScreen()}
      </main>

      <BottomNavigation 
        currentScreen={currentScreen} 
        onNavigate={setCurrentScreen}
        userMode={userMode}
      />
    </div>
  );
}