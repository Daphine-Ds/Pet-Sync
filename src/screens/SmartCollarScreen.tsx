import {
  AlertTriangle,
  ArrowLeft,
  Lightbulb,
  Moon,
  Sun,
  Wifi,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';

export function SmartCollarScreen() {
  const {
    pets,
    selectedCollarPetId,
    setSelectedCollarPetId,
    toggleCollarLed,
    updateCollarRadius,
    toggleCollarExitSimulation,
    navigate,
  } = usePetSync();

  const collaredPets = pets.filter((p) => Boolean(p.collarId));
  const activePet =
    collaredPets.find((p) => p.id === selectedCollarPetId) ||
    collaredPets[0] ||
    pets[0];

  const ledOn = activePet?.ledActive ?? true;
  const exited = activePet?.exitedSafeZone ?? false;
  const radius = activePet?.safeZoneRadius ?? 150;
  // Map 50..500m radius to SVG circle radius 28..68
  const svgRadius = Math.round(28 + ((radius - 50) / 450) * 40);

  return (
    <AppShell hideBottomNav>
      <div className="flex flex-col">
        {/* Contextual Header */}
        <header className="px-5 lg:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="Voltar para início"
              className="w-11 h-11 rounded-full bg-surface-white border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <h1 className="font-headline text-xl font-bold text-on-surface truncate">
                Coleira Inteligente PS
              </h1>
              <p className="font-mono text-xs text-on-surface-variant truncate">
                {activePet?.collarId || 'PS-4082'} • {activePet?.name} (Simulação)
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-xs font-semibold shrink-0 whitespace-nowrap">
            <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
            Conectada
          </span>
        </header>

        {/* Pet Switcher if multiple collars exist */}
        {collaredPets.length > 1 && (
          <div className="px-5 lg:px-8 pb-4 flex items-center gap-2 overflow-x-auto">
            {collaredPets.map((pet) => (
              <button
                key={pet.id}
                type="button"
                onClick={() => setSelectedCollarPetId(pet.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-label text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activePet?.id === pet.id
                    ? 'bg-azul-vibrante text-on-azul-vibrante'
                    : 'bg-surface-white border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {pet.name} ({pet.collarId})
              </button>
            ))}
          </div>
        )}

        <main className="px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Product Render + LED Control */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Product Render Card */}
            <section className="bg-surface-white rounded-3xl border border-outline-variant p-4 shadow-sm flex flex-col gap-3">
              <div className="relative rounded-2xl overflow-hidden bg-surface-container-low">
                <ImgWithFallback
                  src={ASSETS.collar}
                  alt="Coleira Inteligente PS moderna com logotipo PS gravado na parte frontal"
                  className="w-full h-48 lg:h-56 object-cover"
                />
                <span
                  className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-xs font-semibold shadow-sm transition-colors ${
                    ledOn
                      ? 'bg-rosa text-on-rosa'
                      : 'bg-surface-white text-on-surface-variant'
                  }`}
                >
                  {ledOn ? (
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {ledOn ? 'LED Ativo' : 'LED Desligado'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="bg-surface-container-low rounded-2xl p-2.5 flex flex-col gap-0.5">
                  <span className="font-body text-xs text-on-surface-variant">
                    Bateria
                  </span>
                  <span className="font-mono text-xs font-semibold text-on-surface tabular-nums">
                    {activePet?.battery ?? 86}%
                  </span>
                </div>
                <div className="bg-surface-container-low rounded-2xl p-2.5 flex flex-col gap-0.5">
                  <span className="font-body text-xs text-on-surface-variant">
                    Sinal
                  </span>
                  <span className="font-body text-xs font-semibold text-on-surface">
                    {activePet?.signal ?? 'Estável'}
                  </span>
                </div>
                <div className="bg-surface-container-low rounded-2xl p-2.5 flex flex-col gap-0.5">
                  <span className="font-body text-xs text-on-surface-variant">
                    Área segura
                  </span>
                  <span
                    className={`font-body text-xs font-semibold ${
                      exited ? 'text-danger' : 'text-on-success-container'
                    }`}
                  >
                    {exited ? 'Fora' : 'Dentro'}
                  </span>
                </div>
              </div>
            </section>

            {/* Interactive LED Lighting Control */}
            <section className="bg-surface-white rounded-3xl border border-outline-variant p-4 shadow-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                    ledOn
                      ? 'bg-rosa text-on-rosa'
                      : 'bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  <Lightbulb className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-title text-base font-semibold text-on-surface">
                    Iluminação LED noturna
                  </h2>
                  <p className="font-body text-xs text-on-surface-variant">
                    {ledOn
                      ? 'Ligada (Rosa suave) • Demonstração'
                      : 'Desligada • Demonstração'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={ledOn}
                aria-label="Alternar iluminação LED noturna"
                onClick={() => activePet && toggleCollarLed(activePet.id)}
                className={`w-14 h-8 rounded-full p-1 flex items-center transition-colors shrink-0 cursor-pointer ${
                  ledOn
                    ? 'bg-azul-vibrante justify-end'
                    : 'bg-surface-container-high justify-start'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-surface-white shadow-sm" />
              </button>
            </section>
          </div>

          {/* Right Column: Safe Zone + Location History */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Pet Location & Safe Zone Card */}
            <section className="bg-surface-white rounded-3xl border border-outline-variant p-4 lg:p-5 shadow-sm flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-base font-semibold text-on-surface">
                  Localização e área segura
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    activePet && toggleCollarExitSimulation(activePet.id)
                  }
                  className={`min-h-[36px] font-label text-xs font-semibold px-3.5 py-1.5 rounded-full hover:opacity-90 cursor-pointer whitespace-nowrap ${
                    exited
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-rosa-tint text-on-rosa-tint'
                  }`}
                >
                  {exited ? 'Retornar à área' : 'Simular saída'}
                </button>
              </div>

              {/* Simulated Exit Alert Banner */}
              {exited && (
                <div className="bg-danger-container text-on-danger-container rounded-2xl p-3 flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-5 h-5 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="font-label text-sm font-semibold text-on-danger-container">
                      Alerta: {activePet?.name} saiu da área segura!
                    </p>
                    <p className="font-body text-xs text-on-danger-container">
                      Afastamento detectado a 180m do perímetro (simulação).
                    </p>
                  </div>
                </div>
              )}

              {/* Stylized Location Preview */}
              <div className="relative h-44 lg:h-52 rounded-2xl bg-azul-claro-tint border border-azul-claro overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 320 160" className="w-full h-full" aria-hidden="true">
                  <path
                    d="M0 45 H320 M0 110 H320 M80 0 V160 M220 0 V160"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                  />
                  <circle
                    cx="160"
                    cy="80"
                    r={svgRadius}
                    fill="#89D4FF"
                    fillOpacity="0.35"
                    stroke={exited ? '#BA1A1A' : '#44ACFF'}
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                </svg>
                <div
                  style={{
                    transform: exited ? 'translate(74px, -30px)' : 'translate(0px, 0px)',
                  }}
                  className="absolute flex flex-col items-center transition-transform duration-300 ease-out"
                >
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-white text-on-surface font-label text-xs font-semibold shadow-sm mb-1">
                    {activePet?.name}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full border-2 border-surface-white shadow-sm ${
                      exited ? 'bg-danger' : 'bg-azul-vibrante'
                    }`}
                  />
                </div>
              </div>

              {/* Safe Zone Radius Slider */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="radius-range"
                    className="font-label text-sm font-semibold text-on-surface"
                  >
                    Raio da área segura
                  </label>
                  <span className="font-mono text-xs text-on-azul-vibrante-tint tabular-nums">
                    {radius} m
                  </span>
                </div>
                <input
                  id="radius-range"
                  type="range"
                  min={50}
                  max={500}
                  step={50}
                  value={radius}
                  onChange={(e) =>
                    activePet &&
                    updateCollarRadius(activePet.id, Number(e.target.value))
                  }
                  className="w-full accent-azul-vibrante cursor-pointer"
                />
              </div>
            </section>

            {/* Location History Timeline */}
            <section
              id="historico"
              className="bg-surface-white rounded-3xl border border-outline-variant p-4 lg:p-5 shadow-sm flex flex-col gap-3"
            >
              <h2 className="font-title text-base font-semibold text-on-surface">
                Histórico de localização
              </h2>
              <ul className="flex flex-col gap-3">
                {(activePet?.history ?? []).map((entry) => (
                  <li key={entry.id} className="flex items-start gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                        entry.dotColor === 'rosa'
                          ? 'bg-rosa'
                          : entry.dotColor === 'azul-claro'
                            ? 'bg-azul-claro'
                            : 'bg-azul-vibrante'
                      }`}
                    />
                    <div className="flex-1 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-body text-sm text-on-surface">
                          {entry.location}
                        </p>
                        <p className="font-body text-xs text-on-surface-variant">
                          {entry.note}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums shrink-0">
                        {entry.time}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </AppShell>
  );
}
