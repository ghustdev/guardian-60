import { Clock, AlertTriangle, CheckCircle2, Circle, Plus } from 'lucide-react';
import { useState } from 'react';
import type { UserMode } from '../App';

interface MedicationScreenProps {
  userMode: UserMode;
}

export function MedicationScreen({ userMode }: MedicationScreenProps) {
  const [showInteractionCheck, setShowInteractionCheck] = useState(false);
  
  const medications = [
    { id: 1, name: 'Captopril 25mg', time: '08:00', status: 'completed', dosage: '1 comprimido' },
    { id: 2, name: 'Sinvastatina 20mg', time: '08:00', status: 'completed', dosage: '1 comprimido' },
    { id: 3, name: 'Captopril 25mg', time: '14:00', status: 'pending', dosage: '1 comprimido' },
    { id: 4, name: 'Metformina 500mg', time: '20:00', status: 'pending', dosage: '1 comprimido' },
    { id: 5, name: 'Captopril 25mg', time: '22:00', status: 'pending', dosage: '1 comprimido' },
  ];

  const completedToday = medications.filter(m => m.status === 'completed').length;
  const totalToday = medications.length;
  const adherencePercentage = Math.round((completedToday / totalToday) * 100);

  const confirmMedication = (id: number) => {
    alert(`Medicação ${id} confirmada! Lembre-se de tomar com água.`);
  };

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Status de Adesão */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-md">
        <h2 className="text-2xl text-slate-900 mb-6">
          {userMode === 'elderly' ? 'Meus Remédios Hoje' : 'Adesão do Paciente'}
        </h2>
        
        <div className="flex items-center gap-6">
          {/* Gráfico de Rosca */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="12"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#10b981"
                strokeWidth="12"
                strokeDasharray={`${adherencePercentage * 2.51} 251`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl text-slate-900">{adherencePercentage}%</span>
            </div>
          </div>

          <div>
            <p className="text-4xl text-slate-900 mb-2">{completedToday} de {totalToday}</p>
            <p className="text-xl text-slate-600">Doses Tomadas</p>
          </div>
        </div>
      </div>

      {/* Alerta de Segurança */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-6 shadow-md">
        <div className="flex items-start gap-4 mb-4">
          <AlertTriangle className="w-9 h-9 text-amber-600 flex-shrink-0 mt-1" strokeWidth={2.5} />
          <div>
            <p className="text-xl text-amber-900 mb-2">Verificação de Segurança</p>
            <p className="text-lg text-amber-800">Verifique se há interações entre seus medicamentos</p>
          </div>
        </div>
        <button 
          onClick={() => setShowInteractionCheck(!showInteractionCheck)}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white py-5 rounded-xl transition-colors text-xl shadow-sm"
        >
          🤖 Verificar Interações (IA)
        </button>
        
        {showInteractionCheck && (
          <div className="mt-4 bg-white/80 backdrop-blur-sm rounded-xl p-5 border-2 border-amber-200">
            <p className="text-lg text-green-700 mb-2">✓ Análise Concluída</p>
            <p className="text-slate-700">
              Nenhuma interação medicamentosa perigosa detectada entre seus medicamentos atuais.
            </p>
          </div>
        )}
      </div>

      {/* Botão Adicionar */}
      {userMode === 'caregiver' && (
        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-2xl text-xl flex items-center justify-center gap-3 shadow-md transition-all">
          <Plus className="w-7 h-7" />
          Adicionar Nova Medicação
        </button>
      )}

      {/* Lista de Medicação */}
      <div className="space-y-4">
        <h3 className="text-xl text-slate-800 px-1">
          {userMode === 'elderly' ? 'Horários de Hoje' : 'Agenda Completa'}
        </h3>
        
        {medications.map((med) => (
          <div
            key={med.id}
            className={`bg-white border-2 rounded-2xl p-6 shadow-md transition-all ${
              med.status === 'completed'
                ? 'border-green-300 bg-green-50/40'
                : 'border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 pt-1">
                {med.status === 'completed' ? (
                  <CheckCircle2 className="w-10 h-10 text-green-600" strokeWidth={2.5} />
                ) : (
                  <Circle className="w-10 h-10 text-slate-400" strokeWidth={2} />
                )}
              </div>

              <div className="flex-1">
                <p className="text-2xl text-slate-900 mb-2">{med.name}</p>
                <p className="text-lg text-slate-600 mb-3">{med.dosage}</p>
                
                <div className="flex items-center gap-2 text-slate-700">
                  <Clock className="w-6 h-6" />
                  <span className="text-xl">{med.time}</span>
                </div>
              </div>

              {med.status === 'pending' && (
                <button 
                  onClick={() => confirmMedication(med.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl transition-colors text-lg shadow-sm"
                >
                  Confirmar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}