import { useState } from 'react';
import { Shield, Activity, Bell, Share2, Trash2, AlertCircle } from 'lucide-react';

interface PrivacySetting {
  id: string;
  title: string;
  description: string;
  icon: typeof Shield;
  enabled: boolean;
}

export function PrivacyScreen() {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [settings, setSettings] = useState<PrivacySetting[]>([
    {
      id: 'fall-detection',
      title: 'Monitoramento de Quedas',
      description: 'Detecta quedas e envia alertas automáticos para seus contatos de emergência',
      icon: Activity,
      enabled: true,
    },
    {
      id: 'medication-sharing',
      title: 'Compartilhamento de Sinais de Medicação',
      description: 'Compartilha informações sobre adesão medicamentosa com cuidadores autorizados',
      icon: Share2,
      enabled: true,
    },
    {
      id: 'health-alerts',
      title: 'Alertas de Saúde',
      description: 'Monitora sinais vitais e envia notificações em caso de alterações',
      icon: Bell,
      enabled: true,
    },
    {
      id: 'location-tracking',
      title: 'Rastreamento de Localização',
      description: 'Permite que cuidadores vejam sua localização em situações de emergência',
      icon: Shield,
      enabled: false,
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(settings.map(setting =>
      setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
    ));
  };

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Cabeçalho */}
      <div className="bg-purple-50 border-2 border-purple-200 rounded-3xl p-6">
        <div className="flex items-center gap-4 mb-3">
          <Shield className="w-10 h-10 text-purple-600" strokeWidth={2} />
          <h2 className="text-2xl text-slate-800">Privacidade e Dados</h2>
        </div>
        <p className="text-slate-700 text-lg leading-relaxed">
          Controle como seus dados são coletados e compartilhados. Você tem total controle sobre suas informações.
        </p>
      </div>

      {/* Consentimento Granular */}
      <div className="space-y-4">
        <h3 className="text-lg text-slate-700 px-1">Controles de Privacidade</h3>
        
        {settings.map((setting) => {
          const Icon = setting.icon;
          
          return (
            <div
              key={setting.id}
              className="bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7 text-purple-600" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <p className="text-xl text-slate-800 mb-2">{setting.title}</p>
                  <p className="text-slate-600 leading-relaxed">{setting.description}</p>
                </div>
              </div>

              {/* Toggle Grande */}
              <button
                onClick={() => toggleSetting(setting.id)}
                className={`w-full py-4 px-6 rounded-xl text-lg transition-all ${
                  setting.enabled
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                }`}
                aria-pressed={setting.enabled}
              >
                {setting.enabled ? '✓ LIGADO' : 'DESLIGADO'}
              </button>
            </div>
          );
        })}
      </div>

      {/* Informações LGPD */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
        <div className="flex items-start gap-3 mb-3">
          <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <p className="text-lg text-blue-900 mb-2">Seus Direitos (LGPD)</p>
            <p className="text-blue-800 leading-relaxed">
              Você pode acessar, corrigir ou excluir seus dados a qualquer momento. Seus dados são criptografados e armazenados com segurança.
            </p>
          </div>
        </div>
      </div>

      {/* Botão de Apagar Dados */}
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <Trash2 className="w-9 h-9 text-red-600" strokeWidth={2} />
          <div>
            <p className="text-xl text-red-900 mb-1">Zona de Exclusão</p>
            <p className="text-red-800">Esta ação não pode ser desfeita</p>
          </div>
        </div>
        
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-xl transition-colors text-xl"
          >
            Apagar Meus Dados
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-red-900 text-lg text-center mb-4">
              Tem certeza? Todos os seus dados serão permanentemente excluídos.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 py-4 rounded-xl transition-colors text-lg"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  alert('Solicitação de exclusão enviada. Seus dados serão removidos em até 30 dias.');
                  setShowDeleteConfirm(false);
                }}
                className="bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl transition-colors text-lg"
              >
                Confirmar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
