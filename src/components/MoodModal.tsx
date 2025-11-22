import { X } from 'lucide-react';
import { useState } from 'react';

interface MoodModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const moods = [
  { id: 'muito-feliz', emoji: '😄', label: 'Muito Feliz', color: 'bg-green-100 border-green-400 hover:bg-green-200' },
  { id: 'feliz', emoji: '🙂', label: 'Feliz', color: 'bg-lime-100 border-lime-400 hover:bg-lime-200' },
  { id: 'neutro', emoji: '😐', label: 'Neutro', color: 'bg-yellow-100 border-yellow-400 hover:bg-yellow-200' },
  { id: 'triste', emoji: '😔', label: 'Triste', color: 'bg-orange-100 border-orange-400 hover:bg-orange-200' },
  { id: 'muito-triste', emoji: '😢', label: 'Muito Triste', color: 'bg-red-100 border-red-400 hover:bg-red-200' },
];

export function MoodModal({ isOpen, onClose }: MoodModalProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (selectedMood) {
      alert(`Humor registrado: ${moods.find(m => m.id === selectedMood)?.label}\nObservação: ${note || 'Nenhuma'}`);
      setSelectedMood(null);
      setNote('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b-2 border-slate-200 px-6 py-5 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-2xl text-slate-900">Como você está hoje?</h2>
          <button
            onClick={onClose}
            className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors"
          >
            <X className="w-6 h-6 text-slate-700" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-3">
            {moods.map((mood) => (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(mood.id)}
                className={`w-full border-2 rounded-2xl p-5 flex items-center gap-4 transition-all shadow-sm ${
                  mood.color
                } ${selectedMood === mood.id ? 'ring-4 ring-blue-300 scale-105' : ''}`}
              >
                <span className="text-5xl">{mood.emoji}</span>
                <span className="text-2xl text-slate-900">{mood.label}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="block text-lg text-slate-800 mb-3">
              Quer adicionar uma observação? (Opcional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Como foi seu dia? O que está sentindo?"
              className="w-full border-2 border-slate-200 rounded-2xl p-4 text-lg focus:border-blue-400 focus:outline-none resize-none"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onClose}
              className="py-4 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={!selectedMood}
              className={`py-4 rounded-xl text-lg transition-colors ${
                selectedMood
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
