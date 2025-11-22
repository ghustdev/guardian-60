import { useState } from 'react';
import { CheckCircle2, Smile, Mic, Lock, Calendar, AlertCircle } from 'lucide-react';
import type { Screen } from '../App';
import type { UserMode } from '../App';
import { MoodModal } from './MoodModal';
import { VoiceAssistantModal } from './VoiceAssistantModal';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  userMode: UserMode;
}

export function HomeScreen({ onNavigate, userMode }: HomeScreenProps) {
  const [showMoodModal, setShowMoodModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [healthStatus, setHealthStatus] = useState<'good' | 'attention'>('good');

  return (
    <>
      <div className="px-6 py-6 space-y-6">
        {/* Cartão Central de Status */}
        <div className={`border-2 rounded-3xl p-8 shadow-md transition-all ${
          healthStatus === 'good' 
            ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300' 
            : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300'
        }`}>
          <h2 className="text-2xl text-slate-800 mb-6">
            {userMode === 'elderly' ? 'Como Está Minha Rotina' : 'Saúde do Paciente'}
          </h2>
          
          <div className="flex flex-col items-center gap-5 mb-6">
            <div className={`w-28 h-28 rounded-full flex items-center justify-center border-4 shadow-lg ${
              healthStatus === 'good'
                ? 'bg-green-100 border-green-400'
                : 'bg-amber-100 border-amber-400'
            }`}>
              {healthStatus === 'good' ? (
                <CheckCircle2 className="w-16 h-16 text-green-600" strokeWidth={3} />
              ) : (
                <AlertCircle className="w-16 h-16 text-amber-600" strokeWidth={3} />
              )}
            </div>
            <p className={`text-3xl text-center ${
              healthStatus === 'good' ? 'text-green-700' : 'text-amber-700'
            }`}>
              {healthStatus === 'good' ? 'Tudo Certo!' : 'Atenção Necessária'}
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-5 border border-slate-200">
            <p className="text-slate-600 mb-2 text-lg">Próximo Lembrete:</p>
            <p className="text-2xl text-slate-900 mb-1">14:00 – Medicação</p>
            <p className="text-lg text-slate-700">Captopril 25mg</p>
          </div>

          <button 
            onClick={() => onNavigate('medication')}
            className={`w-full py-5 rounded-2xl transition-all text-xl shadow-md hover:shadow-lg ${
              userMode === 'elderly'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            📋 Ver Agenda Completa
          </button>
        </div>

        {/* Blocos de Ações Rápidas */}
        <div className="space-y-4">
          <h3 className="text-xl text-slate-800 px-1">
            {userMode === 'elderly' ? 'O que deseja fazer?' : 'Ações Rápidas'}
          </h3>
          
          {/* Registro de Humor */}
          <button 
            onClick={() => setShowMoodModal(true)}
            className="w-full bg-white border-2 border-slate-200 hover:border-yellow-400 hover:bg-yellow-50 rounded-2xl p-6 flex items-center gap-5 transition-all shadow-md hover:shadow-lg active:scale-98"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Smile className="w-9 h-9 text-yellow-600" strokeWidth={2.5} />
            </div>
            <div className="text-left flex-1">
              <p className="text-xl text-slate-900 mb-1">Registro de Humor</p>
              <p className="text-lg text-slate-600">Como você está se sentindo?</p>
            </div>
          </button>

          {/* Solicitar Conversa */}
          <button 
            onClick={() => setShowVoiceModal(true)}
            className="w-full bg-white border-2 border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded-2xl p-6 flex items-center gap-5 transition-all shadow-md hover:shadow-lg active:scale-98"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Mic className="w-9 h-9 text-blue-600" strokeWidth={2.5} />
            </div>
            <div className="text-left flex-1">
              <p className="text-xl text-slate-900 mb-1">Conversar com Assistente</p>
              <p className="text-lg text-slate-600">Tire dúvidas ou peça ajuda</p>
            </div>
          </button>

          {/* Comunidade */}
          <button 
            onClick={() => onNavigate('community')}
            className="w-full bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-300 hover:border-pink-400 rounded-2xl p-6 flex items-center gap-5 transition-all shadow-md hover:shadow-lg active:scale-98"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-rose-200 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-3xl">👥</span>
            </div>
            <div className="text-left flex-1">
              <p className="text-xl text-slate-900 mb-1">Entrar na Comunidade</p>
              <p className="text-lg text-slate-700">Converse e faça atividades</p>
            </div>
          </button>

          {/* Ajustar Privacidade */}
          <button 
            onClick={() => onNavigate('privacy')}
            className="w-full bg-white border-2 border-slate-200 hover:border-purple-400 hover:bg-purple-50 rounded-2xl p-6 flex items-center gap-5 transition-all shadow-md hover:shadow-lg active:scale-98"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-violet-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Lock className="w-9 h-9 text-purple-600" strokeWidth={2.5} />
            </div>
            <div className="text-left flex-1">
              <p className="text-xl text-slate-900 mb-1">Privacidade e Dados</p>
              <p className="text-lg text-slate-600">Gerencie suas informações</p>
            </div>
          </button>
        </div>
      </div>

      <MoodModal isOpen={showMoodModal} onClose={() => setShowMoodModal(false)} />
      <VoiceAssistantModal isOpen={showVoiceModal} onClose={() => setShowVoiceModal(false)} />
    </>
  );
}
