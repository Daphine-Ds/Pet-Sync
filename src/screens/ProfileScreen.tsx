import { useState } from 'react';
import {
  ChevronRight,
  HelpCircle,
  PawPrint,
  Radio,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';

export function ProfileScreen() {
  const { user, pets, settings, updateSettings, navigate, logout } = usePetSync();
  const [infoSheet, setInfoSheet] = useState<'privacy' | 'help' | null>(null);

  return (
    <AppShell>
      <div className="flex flex-col">
        <header className="px-5 lg:px-8 pt-6 pb-4">
          <h1 className="font-headline text-2xl font-bold text-on-surface">
            Perfil e Configurações
          </h1>
        </header>

        <main className="px-5 lg:px-8 flex flex-col gap-5 max-w-3xl">
          {/* Tutor Identity Block */}
          <section className="bg-surface-white rounded-3xl border border-outline-variant p-4 lg:p-5 shadow-sm flex items-center gap-4">
            <ImgWithFallback
              src={ASSETS.marina}
              alt={user.name}
              fallbackType="user"
              fallbackLabel={user.name}
              className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h2 className="font-title text-base font-semibold text-on-surface truncate">
                {user.name}
              </h2>
              <p className="font-body text-xs text-on-surface-variant truncate">
                {user.email}
              </p>
              <p className="font-body text-xs text-on-azul-vibrante-tint mt-0.5 tabular-nums">
                {user.neighborhood} • {pets.length} pets cadastrados
              </p>
            </div>
          </section>

          {/* Notification Settings */}
          <section className="bg-surface-white rounded-3xl border border-outline-variant p-4 lg:p-5 shadow-sm flex flex-col gap-4">
            <h2 className="font-title text-base font-semibold text-on-surface">
              Notificações
            </h2>

            <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[44px]">
              <div>
                <p className="font-body text-sm text-on-surface">
                  Alertas da rede de vizinhos
                </p>
                <p className="font-body text-xs text-on-surface-variant">
                  Raio de 3 km ao redor de casa
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.neighborAlerts}
                onChange={(e) =>
                  updateSettings({ neighborAlerts: e.target.checked })
                }
                className="w-5 h-5 rounded-sm border-outline-variant text-azul-vibrante focus:ring-azul-vibrante cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between gap-3 cursor-pointer min-h-[44px]">
              <div>
                <p className="font-body text-sm text-on-surface">
                  Saída de área segura
                </p>
                <p className="font-body text-xs text-on-surface-variant">
                  Avisos imediatos da coleira PS
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.safeZoneExit}
                onChange={(e) =>
                  updateSettings({ safeZoneExit: e.target.checked })
                }
                className="w-5 h-5 rounded-sm border-outline-variant text-azul-vibrante focus:ring-azul-vibrante cursor-pointer"
              />
            </label>
          </section>

          {/* Management & Support Links */}
          <section className="bg-surface-white rounded-3xl border border-outline-variant divide-y divide-outline-variant shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => navigate('pets')}
              className="w-full min-h-[54px] p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 font-body text-sm text-on-surface">
                <PawPrint
                  className="w-5 h-5 text-on-azul-vibrante-tint"
                  aria-hidden="true"
                />
                Dados dos pets
              </span>
              <ChevronRight
                className="w-4 h-4 text-on-surface-variant"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => navigate('collar')}
              className="w-full min-h-[54px] p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 font-body text-sm text-on-surface">
                <Radio
                  className="w-5 h-5 text-on-azul-vibrante-tint"
                  aria-hidden="true"
                />
                Gerenciamento da coleira PS
              </span>
              <ChevronRight
                className="w-4 h-4 text-on-surface-variant"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setInfoSheet('privacy')}
              className="w-full min-h-[54px] p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 font-body text-sm text-on-surface">
                <ShieldCheck
                  className="w-5 h-5 text-on-rosa-tint"
                  aria-hidden="true"
                />
                Privacidade e segurança
              </span>
              <ChevronRight
                className="w-4 h-4 text-on-surface-variant"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setInfoSheet('help')}
              className="w-full min-h-[54px] p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 font-body text-sm text-on-surface">
                <HelpCircle
                  className="w-5 h-5 text-on-surface-variant"
                  aria-hidden="true"
                />
                Ajuda e suporte
              </span>
              <ChevronRight
                className="w-4 h-4 text-on-surface-variant"
                aria-hidden="true"
              />
            </button>
          </section>

          <button
            type="button"
            onClick={logout}
            className="w-full min-h-[48px] text-center py-3 rounded-full bg-danger-container text-on-danger-container font-label text-sm font-semibold hover:opacity-95 cursor-pointer"
          >
            Sair da conta
          </button>
        </main>
      </div>

      {/* Privacy & Help Sheet */}
      {infoSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-sheet-title"
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end lg:items-center justify-center p-0 lg:p-4"
        >
          <div className="w-full max-w-[420px] bg-surface-white rounded-t-3xl lg:rounded-3xl p-6 flex flex-col gap-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2
                id="info-sheet-title"
                className="font-headline text-xl font-semibold text-on-surface"
              >
                {infoSheet === 'privacy'
                  ? 'Privacidade e segurança'
                  : 'Ajuda e suporte'}
              </h2>
              <button
                type="button"
                onClick={() => setInfoSheet(null)}
                aria-label="Fechar"
                className="w-10 h-10 rounded-full bg-surface-container-low inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {infoSheet === 'privacy' ? (
              <div className="flex flex-col gap-2.5 text-sm text-on-surface-variant">
                <p>
                  Seus dados pessoais e telefone nunca são exibidos publicamente nos alertas do mapa ou na rede de vizinhos.
                </p>
                <p>
                  O contato em casos de animal encontrado ocorre exclusivamente pelo chat protegido PetSync, mantendo sua localização residencial aproximada.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5 text-sm text-on-surface-variant">
                <p>
                  Precisa parear uma nova Coleira Inteligente PS ou configurar alertas de bairro?
                </p>
                <p>
                  Acesse o painel da coleira em Meus Pets para testar o raio da área segura, iluminação LED noturna e histórico de localização.
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setInfoSheet(null)}
              className="w-full min-h-[46px] bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-3 rounded-full cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
