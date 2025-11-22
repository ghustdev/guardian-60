import { Phone, UserPlus, Mail, MessageCircle, Video, Bell } from 'lucide-react';
import { useState } from 'react';
import type { UserMode } from '../App';

interface SupportNetworkScreenProps {
  userMode: UserMode;
}

export function SupportNetworkScreen({ userMode }: SupportNetworkScreenProps) {
  const [showAddContact, setShowAddContact] = useState(false);
  
  const contacts = [
    { id: 1, name: 'Dr. Silva', role: 'Médico Geriatra', phone: '(11) 98765-4321', type: 'medical' },
    { id: 2, name: 'Maria (Filha)', role: 'Contato de Emergência', phone: '(11) 91234-5678', type: 'family' },
    { id: 3, name: 'João (Filho)', role: 'Cuidador Autorizado', phone: '(11) 99876-5432', type: 'family' },
  ];

  const handleCall = (name: string, phone: string) => {
    alert(`Ligando para ${name} no número ${phone}...`);
  };

  const handleMessage = (name: string) => {
    alert(`Abrindo conversa com ${name}...`);
  };

  return (
    <div className="px-6 py-6 space-y-6">
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-md">
        <h2 className="text-2xl text-slate-900 mb-2">
          {userMode === 'elderly' ? 'Meus Contatos' : 'Rede de Apoio'}
        </h2>
        <p className="text-lg text-slate-600">
          {userMode === 'elderly' 
            ? 'Pessoas que cuidam de você' 
            : 'Gerenciar contatos de emergência'}
        </p>
      </div>

      {/* Lista de Contatos */}
      <div className="space-y-4">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all"
          >
            <div className="flex items-start gap-4 mb-5">
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 text-4xl shadow-sm ${
                contact.type === 'medical' ? 'bg-blue-100' : 'bg-green-100'
              }`}>
                {contact.type === 'medical' ? '👨‍⚕️' : '👤'}
              </div>
              <div className="flex-1">
                <p className="text-2xl text-slate-900 mb-2">{contact.name}</p>
                <p className="text-lg text-slate-600 mb-2">{contact.role}</p>
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="w-5 h-5" />
                  <p className="text-xl">{contact.phone}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleCall(contact.name, contact.phone)}
                className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-lg shadow-sm"
              >
                <Phone className="w-6 h-6" />
                Ligar
              </button>
              <button 
                onClick={() => handleMessage(contact.name)}
                className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-lg shadow-sm"
              >
                <MessageCircle className="w-6 h-6" />
                Mensagem
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Adicionar Contato */}
      <button 
        onClick={() => setShowAddContact(!showAddContact)}
        className={`w-full py-5 rounded-2xl text-xl flex items-center justify-center gap-3 border-2 shadow-md transition-all ${
          userMode === 'elderly'
            ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
            : 'bg-purple-600 hover:bg-purple-700 text-white border-purple-600'
        }`}
      >
        <UserPlus className="w-7 h-7" />
        Adicionar Novo Contato
      </button>

      {showAddContact && (
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-md">
          <p className="text-lg text-slate-700 mb-4">
            Para adicionar um novo contato, solicite ajuda ao cuidador ou entre em contato com o suporte.
          </p>
          <button 
            onClick={() => setShowAddContact(false)}
            className="w-full bg-slate-200 hover:bg-slate-300 text-slate-800 py-3 rounded-xl text-lg"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Botão de Emergência */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-300 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-8 h-8 text-red-600 animate-pulse" />
          <p className="text-xl text-red-900">Em caso de emergência</p>
        </div>
        <button 
          onClick={() => handleCall('SAMU', '192')}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-2xl text-2xl flex items-center justify-center gap-3 shadow-md transition-all"
        >
          <Phone className="w-8 h-8" />
          🚨 SOS - Ligar 192
        </button>
      </div>
    </div>
  );
}