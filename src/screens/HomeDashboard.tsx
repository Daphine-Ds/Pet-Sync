import {
  AlertCircle,
  BatteryCharging,
  Bell,
  CheckCircle2,
  Map as MapIcon,
  Megaphone,
  Navigation,
  Radar,
  Radio,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';

export function HomeDashboard() {
  const {
    user,
    pets,
    alerts,
    notifications,
    selectedCollarPetId,
    setSelectedCollarPetId,
    navigate,
    simulateDashboardNotification,
  } = usePetSync();

  const collaredPets = pets.filter((p) => Boolean(p.collarId));
  const activePet =
    collaredPets.find((p) => p.id === selectedCollarPetId) ||
    collaredPets[0] ||
    pets[0];

  return (
    <AppShell>
      <div className="flex flex-col">
        {/* Top App Header */}
        <header className="px-5 lg:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ImgWithFallback
              src={ASSETS.logo}
              alt="Logo PetSync"
              className="w-12 h-12 object-contain mix-blend-multiply brightness-105 contrast-105 shrink-0 lg:hidden"
            />
            <div>
              <p className="font-body text-xs text-on-surface-variant">
                {user.name}
              </p>
              <h1 className="font-headline text-xl lg:text-2xl font-bold text-on-surface leading-tight">
                Olá! Como está seu pet hoje?
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={simulateDashboardNotification}
            aria-label="Simular notificação"
            className="relative w-11 h-11 rounded-full bg-surface-white border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low shrink-0 cursor-pointer transition-colors"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-rosa" />
          </button>
        </header>

        <main className="px-5 lg:px-8 flex flex-col gap-5">
          {/* Highlight Banner Card in Pastel Yellow (#F9F6C4) */}
          <section className="bg-amarelo-pastel text-on-amarelo-pastel rounded-3xl p-4 lg:p-5 flex items-center justify-between gap-3 shadow-sm">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold text-on-amarelo-pastel">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                Proteção ativa 24h
              </span>
              <p className="font-title text-base lg:text-lg font-semibold text-on-amarelo-pastel text-balance">
                &ldquo;Seu pet protegido, onde quer que esteja.&rdquo;
              </p>
            </div>
            <div className="w-11 h-11 rounded-full bg-surface-white inline-flex items-center justify-center shrink-0 text-on-amarelo-pastel">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
          </section>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:items-start">
            {/* Active Pet & Smart Collar Card */}
            <section
              aria-label="Pet e coleira inteligente"
              className="lg:col-span-7 bg-surface-white rounded-3xl border border-outline-variant p-4 lg:p-5 shadow-sm flex flex-col gap-4"
            >
              {collaredPets.length > 1 && (
                <div className="flex items-center justify-between gap-2 pb-1 border-b border-outline-variant/60">
                  <span className="font-label text-xs font-semibold text-on-surface-variant">
                    Coleira em destaque
                  </span>
                  <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-full">
                    {collaredPets.map((pet) => (
                      <button
                        key={pet.id}
                        type="button"
                        onClick={() => setSelectedCollarPetId(pet.id)}
                        className={`px-3 py-1 rounded-full font-label text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          activePet?.id === pet.id
                            ? 'bg-azul-vibrante text-on-azul-vibrante'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {pet.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activePet && (
                <>
                  <div className="flex items-center gap-3.5">
                    <ImgWithFallback
                      src={activePet.photo}
                      alt={`${activePet.name}, ${activePet.breed}`}
                      fallbackLabel={activePet.name}
                      className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl object-cover border border-outline-variant shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-title text-base lg:text-lg font-semibold text-on-surface truncate">
                          {activePet.name}
                        </h2>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold whitespace-nowrap ${
                            activePet.exitedSafeZone
                              ? 'bg-danger-container text-on-danger-container'
                              : 'bg-success-container text-on-success-container'
                          }`}
                        >
                          {activePet.exitedSafeZone ? 'Fora da área' : 'Área segura'}
                        </span>
                      </div>
                      <p className="font-body text-xs text-on-surface-variant">
                        {activePet.breed} • {activePet.age}
                      </p>
                      <p className="font-mono text-xs text-on-surface-variant mt-0.5 tabular-nums">
                        Coleira {activePet.collarId || 'Sem vínculo'}
                      </p>
                    </div>
                  </div>

                  {/* Smart Collar Telemetry (Simulated) */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-surface-container-low rounded-2xl p-3 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-azul-claro-tint text-on-azul-claro-tint inline-flex items-center justify-center shrink-0">
                        <BatteryCharging className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-body text-xs text-on-surface-variant">
                          Bateria
                        </p>
                        <p className="font-mono text-xs font-semibold text-on-surface tabular-nums">
                          {activePet.battery ?? 86}%
                        </p>
                      </div>
                    </div>

                    <div className="bg-surface-container-low rounded-2xl p-3 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-rosa-tint text-on-rosa-tint inline-flex items-center justify-center shrink-0">
                        <Navigation className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-body text-xs text-on-surface-variant">
                          Localização
                        </p>
                        <p className="font-body text-xs font-semibold text-on-surface truncate">
                          {activePet.location ?? 'Parque Ibirapuera'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate('collar', { petId: activePet.id })}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-2.5 px-3 rounded-full hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Painel Coleira</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('map')}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-surface-container-low text-on-surface border border-outline-variant font-label text-sm font-semibold py-2.5 px-3 rounded-full hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Ver no mapa</span>
                    </button>
                  </div>
                </>
              )}
            </section>

            {/* Quick Shortcuts */}
            <section
              aria-label="Atalhos rápidos"
              className="lg:col-span-5 flex flex-col gap-3"
            >
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Ações rápidas
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                <button
                  type="button"
                  onClick={() => navigate('report-lost')}
                  className="bg-rosa-tint text-on-rosa-tint rounded-3xl p-4 flex flex-col items-start text-left gap-2.5 border border-rosa hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-rosa text-on-rosa inline-flex items-center justify-center">
                    <Megaphone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-title text-base font-semibold text-on-rosa-tint block leading-snug">
                      Registrar pet perdido
                    </span>
                    <span className="font-body text-xs text-on-rosa-tint/90">
                      Ativar alerta para vizinhos
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('alerts')}
                  className="bg-azul-claro-tint text-on-azul-claro-tint rounded-3xl p-4 flex flex-col items-start text-left gap-2.5 border border-azul-claro hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-azul-claro text-on-azul-claro inline-flex items-center justify-center">
                    <Radar className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-title text-base font-semibold text-on-azul-claro-tint block leading-snug">
                      Desaparecidos próximos
                    </span>
                    <span className="font-body text-xs text-on-azul-claro-tint/90 tabular-nums">
                      {alerts.length} alertas no seu bairro
                    </span>
                  </div>
                </button>
              </div>
            </section>
          </div>

          {/* Recent Notifications Area */}
          <section aria-label="Notificações recentes" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Notificações recentes
              </h2>
              <button
                type="button"
                onClick={() => navigate('alerts')}
                className="font-label text-xs font-semibold text-on-azul-vibrante-tint hover:underline min-h-[36px] px-2 cursor-pointer"
              >
                Ver todas
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {notifications.map((notif) => (
                <article
                  key={notif.id}
                  className="bg-surface-white rounded-3xl border border-outline-variant p-3.5 flex items-start gap-3"
                >
                  <div
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 ${
                      notif.type === 'safe'
                        ? 'bg-success-container text-on-success-container'
                        : notif.type === 'sighting'
                          ? 'bg-azul-vibrante-tint text-on-azul-vibrante-tint'
                          : 'bg-rosa-tint text-on-rosa-tint'
                    }`}
                  >
                    {notif.type === 'safe' ? (
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-label text-sm font-semibold text-on-surface truncate">
                        {notif.title}
                      </p>
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
                        {notif.time}
                      </span>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant mt-0.5">
                      {notif.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </AppShell>
  );
}
