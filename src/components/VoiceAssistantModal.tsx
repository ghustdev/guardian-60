import { X, Mic, MicOff } from 'lucide-react';
import { useState } from 'react';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VoiceAssistantModal({ isOpen, onClose }: VoiceAssistantModalProps) {
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'assistant', text: 'Olá! Sou seu assistente virtual. Como posso ajudá-lo hoje?' }
  ]);

  if (!isOpen) return null;

  const toggleListening = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setMessages([...messages, 
          { type: 'user', text: 'Qual é minha próxima medicação?' },
          { type: 'assistant', text: 'Sua próxima medicação é às 14:00. Você deve tomar Captopril 25mg, 1 comprimido. Deseja que eu configure um lembrete?' }
        ]);
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  const quickQuestions = [
    'Quando tomar remédio?',
    'Como estou de saúde?',
    'Próximas atividades',
    'Ligar para família'
  ];

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-md w-full h-[85vh] flex flex-col shadow-2xl">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-5 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-2xl text-white">Assistente Virtual</h2>
          <button
            onClick={onClose}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-900 border-2 border-slate-200'
                }`}
              >
                <p className="text-lg">{msg.text}</p>
              </div>
            </div>
          ))}
          
          {isListening && (
            <div className="flex justify-center">
              <div className="bg-blue-100 border-2 border-blue-300 rounded-2xl px-6 py-4 flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-lg text-blue-900">Ouvindo...</span>
              </div>
            </div>
          )}
        </div>

        <div className="border-t-2 border-slate-200 p-6 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {quickQuestions.map((question, idx) => (
              <button
                key={idx}
                onClick={() => setMessages([...messages, 
                  { type: 'user', text: question },
                  { type: 'assistant', text: 'Deixe-me verificar essas informações para você...' }
                ])}
                className="bg-slate-100 hover:bg-slate-200 border-2 border-slate-200 text-slate-800 py-3 px-2 rounded-xl text-sm transition-colors"
              >
                {question}
              </button>
            ))}
          </div>

          <button
            onClick={toggleListening}
            className={`w-full py-5 rounded-2xl text-xl transition-all shadow-md flex items-center justify-center gap-3 ${
              isListening
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-7 h-7" />
                Parar de Ouvir
              </>
            ) : (
              <>
                <Mic className="w-7 h-7" />
                Pressione para Falar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
