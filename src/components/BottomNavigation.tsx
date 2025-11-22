import { Home, Pill, FileText, Users, Heart } from 'lucide-react';
import type { Screen } from '../App';
import type { UserMode } from '../App';

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  userMode: UserMode;
}

export function BottomNavigation({ currentScreen, onNavigate, userMode }: BottomNavigationProps) {
  const navItems = [
    { id: 'home' as Screen, label: 'Início', icon: Home },
    { id: 'medication' as Screen, label: 'Medicação', icon: Pill },
    { id: 'community' as Screen, label: 'Comunidade', icon: Heart },
    { id: 'reports' as Screen, label: 'Relatórios', icon: FileText },
    { id: 'support' as Screen, label: 'Contatos', icon: Users },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-slate-200 max-w-md mx-auto shadow-lg">
      <div className="grid grid-cols-5 gap-0.5 px-1 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-all ${
                isActive 
                  ? userMode === 'elderly' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-purple-100 text-purple-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="w-6 h-6" strokeWidth={2.5} />
              <span className="text-[10px] leading-tight text-center">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}