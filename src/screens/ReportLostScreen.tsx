import React, { useState } from 'react';
import { ArrowLeft, Camera, CheckCircle2, Megaphone } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { usePetSync } from '../context/PetSyncContext';
import type { Species } from '../types';

export function ReportLostScreen() {
  const { navigate, publishLostAlert } = usePetSync();

  const [name, setName] = useState('Pipoca');
  const [species, setSpecies] = useState<Species>('Cão');
  const [breed, setBreed] = useState('SRD');
  const [characteristics, setCharacteristics] = useState(
    'Branco e caramelo, orelhas caídas'
  );
  const [lastLocation, setLastLocation] = useState(
    'Rua Sena Madureira, 890 - Vila Mariana'
  );
  const [date, setDate] = useState('2026-12-07');
  const [notes, setNotes] = useState(
    'Assustado com fogos, responde pelo nome.'
  );
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [published, setPublished] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    publishLostAlert({
      name: name.trim() || 'Pet',
      species,
      breed: breed.trim() || 'SRD',
      characteristics: characteristics.trim(),
      lastLocation: lastLocation.trim(),
      date,
      notes: notes.trim(),
      photo: photoPreview,
    });
    setPublished(true);
  };

  return (
    <AppShell hideBottomNav>
      <div className="flex flex-col">
        {/* Contextual Header */}
        <header className="px-5 lg:px-8 pt-6 pb-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('home')}
            aria-label="Voltar"
            className="w-11 h-11 rounded-full bg-surface-white border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="font-headline text-xl font-bold text-on-surface">
              Registrar Animal Perdido
            </h1>
            <p className="font-body text-xs text-on-surface-variant">
              Notifique vizinhos e ative o mapa
            </p>
          </div>
        </header>

        <main className="px-5 lg:px-8 max-w-2xl">
          {!published ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <label className="bg-surface-white rounded-3xl border border-dashed border-rosa p-4 flex items-center gap-3.5 cursor-pointer hover:bg-rosa-tint/30 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Foto selecionada"
                    className="w-14 h-14 rounded-2xl object-cover border border-outline-variant shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-rosa text-on-rosa inline-flex items-center justify-center shrink-0">
                    <Camera className="w-6 h-6" aria-hidden="true" />
                  </div>
                )}
                <div>
                  <p className="font-title text-base font-semibold text-on-surface">
                    Foto do animal
                  </p>
                  <p className="font-body text-xs text-on-surface-variant">
                    {photoPreview
                      ? 'Imagem carregada (toque para trocar)'
                      : 'Toque para enviar uma foto nítida'}
                  </p>
                </div>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Nome
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Espécie
                  </span>
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value as Species)}
                    className="w-full rounded-xl border border-outline-variant bg-surface-white px-3 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                  >
                    <option value="Cão">Cão</option>
                    <option value="Gato">Gato</option>
                    <option value="Outro">Outro</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-on-surface">
                    Raça
                  </span>
                  <input
                    type="text"
                    required
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    className="w-full rounded-xl border border-outline-variant bg-surface-white px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Cor e características
                </span>
                <input
                  type="text"
                  required
                  value={characteristics}
                  onChange={(e) => setCharacteristics(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Último local onde foi visto
                </span>
                <input
                  type="text"
                  required
                  value={lastLocation}
                  onChange={(e) => setLastLocation(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Data do desaparecimento
                </span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Informações adicionais
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-amarelo-pastel text-on-amarelo-pastel font-label text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm mt-2 hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <Megaphone className="w-4 h-4" aria-hidden="true" />
                <span>Ativar alerta de desaparecimento</span>
              </button>
            </form>
          ) : (
            <section className="bg-surface-white rounded-3xl border border-outline-variant p-6 text-center flex flex-col items-center gap-4 shadow-sm mt-2">
              <div className="w-16 h-16 rounded-full bg-success-container text-on-success-container inline-flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline text-xl font-semibold text-on-surface">
                  Alerta publicado na rede!
                </h2>
                <p className="font-body text-sm text-on-surface-variant text-pretty">
                  O alerta de {name} já está visível para vizinhos próximos e no Mapa de Avistamentos (simulação).
                </p>
              </div>
              <div className="w-full flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('alerts')}
                  className="w-full min-h-[46px] bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-3 px-4 rounded-full hover:opacity-95 cursor-pointer"
                >
                  Ver no PetAlerta
                </button>
                <button
                  type="button"
                  onClick={() => navigate('map')}
                  className="w-full min-h-[46px] bg-surface-container-low text-on-surface font-label text-sm font-semibold py-3 px-4 rounded-full hover:bg-surface-container cursor-pointer"
                >
                  Abrir Mapa de Avistamentos
                </button>
              </div>
            </section>
          )}
        </main>
      </div>
    </AppShell>
  );
}
