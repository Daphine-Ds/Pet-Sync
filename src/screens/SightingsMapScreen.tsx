import React, { useMemo, useState } from 'react';
import {
  Camera,
  Cat,
  Check,
  Dog,
  Eye,
  Plus,
  Radar,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import type {
  MapMarker,
  MarkerSpeciesFilter,
  MarkerTimeframe,
} from '../types';

function badgeStyle(status: MapMarker['status']) {
  if (status === 'Desaparecido') {
    return 'bg-danger-container text-on-danger-container';
  }
  if (status === 'Encontrado') {
    return 'bg-success-container text-on-success-container';
  }
  return 'bg-azul-vibrante-tint text-on-azul-vibrante-tint';
}

export function SightingsMapScreen() {
  const { markers, addSighting } = usePetSync();
  const [speciesFilter, setSpeciesFilter] = useState<MarkerSpeciesFilter>('todos');
  const [timeframe, setTimeframe] = useState<MarkerTimeframe>('mes');
  const [selectedId, setSelectedId] = useState<string>(markers[0]?.id ?? '');

  // Sighting modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [sightingLoc, setSightingLoc] = useState('Rua Vergueiro, altura 2100');
  const [sightingTime, setSightingTime] = useState('15:40');
  const [sightingSpecies, setSightingSpecies] = useState<'cao' | 'gato'>('cao');
  const [sightingPhoto, setSightingPhoto] = useState<string | undefined>(undefined);

  const filteredMarkers = useMemo(() => {
    return markers.filter((m) => {
      const matchesSpecies =
        speciesFilter === 'todos' || m.species === speciesFilter;
      const matchesTime =
        timeframe === 'mes'
          ? true
          : timeframe === '7dias'
            ? m.timeframe === 'hoje' || m.timeframe === '7dias'
            : m.timeframe === 'hoje';
      return matchesSpecies && matchesTime;
    });
  }, [markers, speciesFilter, timeframe]);

  const activeMarker =
    filteredMarkers.find((m) => m.id === selectedId) ||
    filteredMarkers[0] ||
    markers[0];

  const handlePhotoPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSightingPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSightingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = addSighting({
      location: sightingLoc.trim() || 'Rua Vergueiro',
      time: sightingTime,
      species: sightingSpecies,
      photo: sightingPhoto,
    });
    setSelectedId(created.id);
    setSightingPhoto(undefined);
    setModalOpen(false);
  };

  return (
    <AppShell>
      <div className="flex flex-col relative">
        {/* Header & Filters */}
        <header className="px-5 lg:px-8 pt-6 pb-3 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-body text-xs text-on-surface-variant">
                Vila Mariana • Raio 3 km
              </p>
              <h1 className="font-headline text-2xl font-bold text-on-surface">
                Mapa de Avistamentos
              </h1>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-azul-claro-tint text-on-azul-claro-tint font-label text-xs font-semibold whitespace-nowrap shrink-0">
              <Radar className="w-3.5 h-3.5" aria-hidden="true" />
              Simulação
            </span>
          </div>

          {/* Species Filter Chips & Date Select */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSpeciesFilter('todos')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-xs font-semibold shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
                speciesFilter === 'todos'
                  ? 'bg-azul-vibrante text-on-azul-vibrante'
                  : 'bg-surface-white border border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Todos
            </button>
            <button
              type="button"
              onClick={() => setSpeciesFilter('cao')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-xs font-semibold shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
                speciesFilter === 'cao'
                  ? 'bg-azul-vibrante text-on-azul-vibrante'
                  : 'bg-surface-white border border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Dog className="w-3.5 h-3.5" aria-hidden="true" />
              Cães
            </button>
            <button
              type="button"
              onClick={() => setSpeciesFilter('gato')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-xs font-semibold shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
                speciesFilter === 'gato'
                  ? 'bg-azul-vibrante text-on-azul-vibrante'
                  : 'bg-surface-white border border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Cat className="w-3.5 h-3.5" aria-hidden="true" />
              Gatos
            </button>
            <select
              aria-label="Filtrar por data"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as MarkerTimeframe)}
              className="min-h-[38px] rounded-full border border-outline-variant bg-surface-white px-3.5 py-1.5 font-label text-xs font-semibold text-on-surface-variant shrink-0 cursor-pointer"
            >
              <option value="hoje">Hoje</option>
              <option value="7dias">Últimos 7 dias</option>
              <option value="mes">Este mês</option>
            </select>
          </div>
        </header>

        <main className="px-5 lg:px-8 flex flex-col gap-3.5">
          {/* Legend */}
          <div className="bg-surface-white rounded-2xl border border-outline-variant px-4 py-2.5 flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-on-surface">
              <span className="w-3 h-3 rounded-full bg-danger inline-block" />
              Desaparecido
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-on-surface">
              <span className="w-3 h-3 rounded-full bg-azul-vibrante inline-block" />
              Avistamento
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-on-surface">
              <span className="w-3 h-3 rounded-full bg-success inline-block" />
              Encontrado
            </span>
          </div>

          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 items-start">
            {/* Interactive Map Canvas */}
            <section
              aria-label="Mapa interativo de avistamentos"
              className="w-full lg:col-span-7 relative h-80 lg:h-[420px] rounded-3xl bg-azul-claro-tint border border-azul-claro overflow-hidden shadow-sm"
            >
              <svg
                viewBox="0 0 360 320"
                preserveAspectRatio="none"
                className="w-full h-full"
                aria-hidden="true"
              >
                <rect
                  x="20"
                  y="180"
                  width="120"
                  height="95"
                  rx="18"
                  fill="#CCFBF1"
                  opacity="0.7"
                />
                <path
                  d="M0 70 H360 M0 155 H360 M0 245 H360 M95 0 V320 M210 0 V320 M300 0 V320"
                  stroke="#FFFFFF"
                  strokeWidth="8"
                />
                <path
                  d="M35 20 L330 290"
                  stroke="#FFFFFF"
                  strokeWidth="5"
                  opacity="0.8"
                />
                <circle
                  cx="210"
                  cy="155"
                  r="46"
                  fill="#89D4FF"
                  fillOpacity="0.25"
                  stroke="#44ACFF"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </svg>

              {filteredMarkers.map((marker) => {
                const isSelected = activeMarker?.id === marker.id;
                const pinBg =
                  marker.status === 'Desaparecido'
                    ? 'bg-danger text-on-danger'
                    : marker.status === 'Encontrado'
                      ? 'bg-success text-on-success'
                      : 'bg-azul-vibrante text-on-azul-vibrante';

                return (
                  <button
                    key={marker.id}
                    type="button"
                    onClick={() => setSelectedId(marker.id)}
                    style={{
                      top: `${marker.topPercent}%`,
                      left: `${marker.leftPercent}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                  >
                    <span
                      className={`w-10 h-10 rounded-full ${pinBg} border-2 border-surface-white shadow-md inline-flex items-center justify-center transition-transform ${
                        isSelected
                          ? 'scale-115 ring-4 ring-azul-vibrante/30'
                          : 'group-hover:scale-110'
                      }`}
                    >
                      {marker.status === 'Desaparecido' ? (
                        marker.species === 'gato' ? (
                          <Cat className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Dog className="w-4 h-4" aria-hidden="true" />
                        )
                      ) : marker.status === 'Encontrado' ? (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                    <span className="mt-1 px-2.5 py-0.5 rounded-full bg-surface-white text-on-surface font-label text-[11px] font-semibold shadow-sm whitespace-nowrap">
                      {marker.label}
                    </span>
                  </button>
                );
              })}

              {filteredMarkers.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <div className="bg-surface-white/95 rounded-2xl px-4 py-3 border border-outline-variant shadow-sm">
                    <p className="font-label text-sm font-semibold text-on-surface">
                      Nenhum avistamento para este filtro
                    </p>
                    <p className="font-body text-xs text-on-surface-variant mt-0.5">
                      Altere a espécie ou o período acima.
                    </p>
                  </div>
                </div>
              )}
            </section>

            {/* Right Panel on Desktop / Below Map on Mobile */}
            <div className="w-full lg:col-span-5 flex flex-col gap-3">
              {activeMarker && (
                <article className="bg-surface-white rounded-3xl border border-outline-variant p-4 shadow-sm flex items-center gap-3.5">
                  <ImgWithFallback
                    src={activeMarker.photo}
                    alt={activeMarker.title}
                    fallbackLabel={activeMarker.label}
                    className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl object-cover border border-outline-variant shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-title text-base font-semibold text-on-surface truncate">
                        {activeMarker.title}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold whitespace-nowrap ${badgeStyle(
                          activeMarker.status
                        )}`}
                      >
                        {activeMarker.status}
                      </span>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant mt-0.5">
                      {activeMarker.description}
                    </p>
                    <p className="font-mono text-xs text-on-surface-variant mt-1 tabular-nums">
                      {activeMarker.locationTime}
                    </p>
                  </div>
                </article>
              )}

              {/* Desktop inline sightings list + CTA */}
              <div className="hidden lg:flex flex-col gap-2 bg-surface-white rounded-3xl border border-outline-variant p-4 shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-title text-sm font-semibold text-on-surface">
                    Registros visíveis ({filteredMarkers.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-1.5 bg-rosa text-on-rosa font-label text-xs font-semibold px-3.5 py-2 rounded-full hover:opacity-95 cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    Registrar avistamento
                  </button>
                </div>
                <div className="flex flex-col divide-y divide-outline-variant/60">
                  {filteredMarkers.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedId(m.id)}
                      className={`py-2.5 px-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                        activeMarker?.id === m.id
                          ? 'bg-azul-vibrante-tint/50'
                          : 'hover:bg-surface-container-low'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-label text-xs font-semibold text-on-surface truncate">
                          {m.title}
                        </p>
                        <p className="font-mono text-[11px] text-on-surface-variant truncate">
                          {m.locationTime}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-[10px] font-semibold shrink-0 ${badgeStyle(
                          m.status
                        )}`}
                      >
                        {m.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Mobile Floating Action Button: Registrar Avistamento */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="lg:hidden fixed bottom-24 right-4 z-30 min-h-[48px] inline-flex items-center gap-2 bg-rosa text-on-rosa font-label text-sm font-semibold px-4 py-3 rounded-full shadow-lg hover:opacity-95 active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-5 h-5" aria-hidden="true" />
          <span>Registrar avistamento</span>
        </button>

        {/* Sighting Registration Modal */}
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sighting-modal-title"
            className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end lg:items-center justify-center p-0 lg:p-4"
          >
            <form
              onSubmit={handleSightingSubmit}
              className="w-full max-w-[420px] bg-surface-white rounded-t-3xl lg:rounded-3xl p-6 flex flex-col gap-3.5 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="sighting-modal-title"
                  className="font-headline text-xl font-semibold text-on-surface"
                >
                  Registrar avistamento
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Fechar"
                  className="w-10 h-10 rounded-full bg-surface-container-low inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <label className="flex flex-col gap-1 cursor-pointer">
                <span className="font-label text-xs font-semibold text-on-surface">
                  Foto do avistamento
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoPick}
                  className="sr-only"
                />
                <div className="border border-dashed border-outline-variant rounded-2xl p-3 bg-surface-container-low flex items-center gap-3 hover:bg-surface-container transition-colors">
                  {sightingPhoto ? (
                    <img
                      src={sightingPhoto}
                      alt="Prévia do avistamento"
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                  ) : (
                    <Camera
                      className="w-5 h-5 text-on-azul-vibrante-tint shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-body text-xs text-on-surface-variant">
                    {sightingPhoto
                      ? 'Foto selecionada (toque para alterar)'
                      : 'Selecionar foto da câmera ou galeria'}
                  </span>
                </div>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">
                  Localização aproximada
                </span>
                <input
                  type="text"
                  required
                  value={sightingLoc}
                  onChange={(e) => setSightingLoc(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-on-surface">
                    Horário
                  </span>
                  <input
                    type="time"
                    required
                    value={sightingTime}
                    onChange={(e) => setSightingTime(e.target.value)}
                    className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-on-surface">
                    Espécie
                  </span>
                  <select
                    value={sightingSpecies}
                    onChange={(e) =>
                      setSightingSpecies(e.target.value as 'cao' | 'gato')
                    }
                    className="w-full rounded-xl border border-outline-variant bg-surface px-3 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                  >
                    <option value="cao">Cão</option>
                    <option value="gato">Gato</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-3 rounded-full hover:opacity-95 cursor-pointer"
              >
                Publicar no mapa (simulação)
              </button>
            </form>
          </div>
        )}
      </div>
    </AppShell>
  );
}
