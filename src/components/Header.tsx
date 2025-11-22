import { Settings, UserCircle2 } from 'lucide-react';
import type { Screen } from '../App';
import type { UserMode } from '../App';

interface HeaderProps {
  onNavigate: (screen: Screen) => void;
  userMode: UserMode;
  onToggleMode: (mode: UserMode) => void;
}

export function Header({ onNavigate, userMode, onToggleMode }: HeaderProps) {
  return (
    <header className="bg-white border-b-2 border-slate-200 px-6 py-5 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-md">
            <span className="text-2xl">🛡️</span>
          </div>
          <h1 className="text-2xl text-slate-800">Guardian 60+</h1>
        </div>
        
        <button
          onClick={() => onNavigate('privacy')}
          className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-colors"
          aria-label="Configurações e Privacidade"
        >
          <Settings className="w-7 h-7 text-slate-700" />
        </button>
      </div>

      {/* Toggle de Modo */}
      <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
        <button
          onClick={() => onToggleMode('elderly')}
          className={`flex-1 py-2 px-3 rounded-lg transition-all text-sm flex items-center justify-center gap-2 ${
            userMode === 'elderly'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          <UserCircle2 className="w-4 h-4" />
          Modo Idoso
        </button>
        <button
          onClick={() => onToggleMode('caregiver')}
          className={`flex-1 py-2 px-3 rounded-lg transition-all text-sm flex items-center justify-center gap-2 ${
            userMode === 'caregiver'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          <UserCircle2 className="w-4 h-4" />
          Modo Cuidador
        </button>
      </div>
    </header>
  );
}