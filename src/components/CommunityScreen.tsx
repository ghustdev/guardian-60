import { useState } from 'react';
import { MessageCircle, Calendar, Video, Users, MapPin, Clock, UserPlus, Send } from 'lucide-react';
import type { UserMode } from '../App';

interface CommunityScreenProps {
  userMode: UserMode;
}

interface Event {
  id: number;
  title: string;
  type: 'exercise' | 'chat' | 'game';
  time: string;
  participants: number;
  maxParticipants: number;
  location: string;
  host: string;
}

export function CommunityScreen({ userMode }: CommunityScreenProps) {
  const [activeTab, setActiveTab] = useState<'events' | 'chat'>('events');
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'Maria Silva', message: 'Bom dia a todos! Como estão?', time: '09:30', isOwn: false },
    { id: 2, user: 'Você', message: 'Bom dia, Maria! Estou bem, obrigado!', time: '09:32', isOwn: true },
    { id: 3, user: 'João Santos', message: 'Alguém vai na caminhada hoje às 15h?', time: '09:45', isOwn: false },
  ]);

  const events: Event[] = [
    {
      id: 1,
      title: 'Caminhada no Parque',
      type: 'exercise',
      time: 'Hoje, 15:00',
      participants: 8,
      maxParticipants: 15,
      location: 'Parque Ibirapuera',
      host: 'João Santos'
    },
    {
      id: 2,
      title: 'Conversa sobre Jardinagem',
      type: 'chat',
      time: 'Hoje, 16:30',
      participants: 5,
      maxParticipants: 10,
      location: 'Sala Virtual',
      host: 'Ana Costa'
    },
    {
      id: 3,
      title: 'Yoga Matinal',
      type: 'exercise',
      time: 'Amanhã, 08:00',
      participants: 12,
      maxParticipants: 20,
      location: 'Centro Comunitário',
      host: 'Carlos Mendes'
    },
    {
      id: 4,
      title: 'Jogo de Cartas',
      type: 'game',
      time: 'Amanhã, 14:00',
      participants: 4,
      maxParticipants: 8,
      location: 'Salão de Jogos',
      host: 'Rosa Lima'
    }
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'exercise':
        return '🏃';
      case 'chat':
        return '💬';
      case 'game':
        return '🎲';
      default:
        return '📅';
    }
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages([...chatMessages, {
        id: chatMessages.length + 1,
        user: 'Você',
        message: chatMessage,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        isOwn: true
      }]);
      setChatMessage('');
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Cabeçalho */}
      <div className="bg-gradient-to-br from-pink-100 to-rose-100 border-b-2 border-pink-200 px-6 py-6">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-3xl">👥</span>
          </div>
          <div>
            <h2 className="text-2xl text-slate-900">Comunidade 60+</h2>
            <p className="text-lg text-slate-700">247 membros ativos</p>
          </div>
        </div>
        <p className="text-slate-700 text-lg leading-relaxed">
          Conecte-se, converse e participe de atividades com outros membros
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b-2 border-slate-200">
        <button
          onClick={() => setActiveTab('events')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 transition-all text-lg ${
            activeTab === 'events'
              ? 'bg-pink-100 text-pink-700 border-b-4 border-pink-600'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Calendar className="w-6 h-6" />
          Eventos
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 transition-all text-lg ${
            activeTab === 'chat'
              ? 'bg-pink-100 text-pink-700 border-b-4 border-pink-600'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <MessageCircle className="w-6 h-6" />
          Chat Geral
        </button>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 overflow-y-auto bg-slate-50">
        {activeTab === 'events' ? (
          <div className="p-6 space-y-4">
            {/* Criar Evento */}
            <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-5 rounded-2xl text-xl flex items-center justify-center gap-3 shadow-md hover:shadow-lg transition-all">
              <UserPlus className="w-7 h-7" />
              Criar Novo Evento
            </button>

            {/* Lista de Eventos */}
            <h3 className="text-xl text-slate-800 px-1 pt-2">Próximos Eventos</h3>
            
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl">
                    {getEventIcon(event.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl text-slate-900 mb-2">{event.title}</h4>
                    <div className="space-y-1.5 text-slate-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        <span className="text-lg">{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5" />
                        <span className="text-lg">{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5" />
                        <span className="text-lg">
                          {event.participants}/{event.maxParticipants} participantes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 mb-4">
                  <p className="text-slate-700">
                    <span className="text-slate-600">Organizado por:</span>{' '}
                    <span className="font-medium">{event.host}</span>
                  </p>
                </div>

                <button className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl text-lg transition-colors shadow-sm">
                  Participar do Evento
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Mensagens */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'}`}
                >
                  {!msg.isOwn && (
                    <span className="text-sm text-slate-600 mb-1 px-2">{msg.user}</span>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 ${
                      msg.isOwn
                        ? 'bg-pink-600 text-white'
                        : 'bg-white border-2 border-slate-200 text-slate-900'
                    }`}
                  >
                    <p className="text-lg mb-1">{msg.message}</p>
                    <span className={`text-sm ${msg.isOwn ? 'text-pink-100' : 'text-slate-500'}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input de Mensagem */}
            <div className="border-t-2 border-slate-200 bg-white p-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Digite sua mensagem..."
                  className="flex-1 border-2 border-slate-200 rounded-xl px-5 py-4 text-lg focus:border-pink-400 focus:outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-pink-600 hover:bg-pink-700 text-white w-14 h-14 rounded-xl flex items-center justify-center transition-colors shadow-md"
                >
                  <Send className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
