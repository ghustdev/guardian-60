import { TrendingUp, Heart, Activity, Calendar, Download, Filter } from 'lucide-react';
import { useState } from 'react';
import type { UserMode } from '../App';

interface ReportsScreenProps {
  userMode: UserMode;
}

export function ReportsScreen({ userMode }: ReportsScreenProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  return (
    <div className="px-6 py-6 space-y-6">
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-md">
        <h2 className="text-2xl text-slate-900 mb-2">
          {userMode === 'elderly' ? 'Meu Progresso' : 'Relatórios de Saúde'}
        </h2>
        <p className="text-lg text-slate-600">
          {userMode === 'elderly' 
            ? 'Veja como você está indo' 
            : 'Acompanhe o histórico completo do paciente'}
        </p>
      </div>

      {/* Filtros de Período */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-5 h-5 text-slate-600" />
          <span className="text-lg text-slate-700">Período:</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'week', label: 'Esta Semana' },
            { id: 'month', label: 'Este Mês' },
            { id: 'year', label: 'Este Ano' }
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setTimeRange(option.id as any)}
              className={`py-3 px-2 rounded-xl text-base transition-all ${
                timeRange === option.id
                  ? userMode === 'elderly'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards de Resumo */}
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-300 rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-blue-200 rounded-2xl flex items-center justify-center shadow-sm">
              <Heart className="w-9 h-9 text-blue-700" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-xl text-slate-700 mb-1">Adesão Medicamentosa</p>
              <p className="text-4xl text-blue-700">92%</p>
            </div>
          </div>
          <p className="text-lg text-slate-700">
            {timeRange === 'week' 
              ? 'Esta semana você tomou 23 de 25 doses no horário correto' 
              : 'Excelente aderência no período selecionado'}
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-green-200 rounded-2xl flex items-center justify-center shadow-sm">
              <Activity className="w-9 h-9 text-green-700" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-xl text-slate-700 mb-1">Atividade Física</p>
              <p className="text-4xl text-green-700">5.2k</p>
            </div>
          </div>
          <p className="text-lg text-slate-700">
            Passos dados hoje. Meta diária: 6.000 passos
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-purple-200 rounded-2xl flex items-center justify-center shadow-sm">
              <TrendingUp className="w-9 h-9 text-purple-700" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-xl text-slate-700 mb-1">Humor Geral</p>
              <p className="text-4xl text-purple-700">Bom 😊</p>
            </div>
          </div>
          <p className="text-lg text-slate-700">
            Baseado nos últimos 7 registros de humor
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-6 shadow-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-amber-200 rounded-2xl flex items-center justify-center shadow-sm">
              <span className="text-3xl">🫀</span>
            </div>
            <div>
              <p className="text-xl text-slate-700 mb-1">Sinais Vitais</p>
              <p className="text-4xl text-amber-700">Normal</p>
            </div>
          </div>
          <p className="text-lg text-slate-700">
            Pressão: 120/80 mmHg | FC: 72 bpm
          </p>
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="space-y-3">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl text-xl flex items-center justify-center gap-3 shadow-md transition-all">
          <Calendar className="w-7 h-7" />
          Ver Histórico Detalhado
        </button>
        
        {userMode === 'caregiver' && (
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-2xl text-xl flex items-center justify-center gap-3 shadow-md transition-all">
            <Download className="w-7 h-7" />
            Exportar Relatório PDF
          </button>
        )}
      </div>
    </div>
  );
}