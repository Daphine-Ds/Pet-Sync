import React, { useState } from 'react';
import {
  Camera,
  Cpu,
  History,
  Link2,
  Megaphone,
  Plus,
  Radio,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import type { Pet, Species } from '../types';

function statusPillClasses(tone: Pet['statusTone']) {
  switch (tone) {
    case 'success':
      return 'bg-success-container text-on-success-container';
    case 'azul-claro':
      return 'bg-azul-claro-tint text-on-azul-claro-tint';
    case 'amarelo':
      return 'bg-amarelo-pastel text-on-amarelo-pastel';
    case 'danger':
      return 'bg-danger-container text-on-danger-container';
    default:
      return 'bg-azul-vibrante-tint text-on-azul-vibrante-tint';
  }
}

export function MyPetsScreen() {
  const { pets, addPet, linkCollarToPet, navigate } = usePetSync();
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [species, setSpecies] = useState<Species>('Cão');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [description, setDescription] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);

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

  const handleAddPet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addPet({
      name: name.trim(),
      species,
      breed: breed.trim(),
      age: age.trim() || '1 ano',
      description: description.trim() || 'Sem observações adicionais.',
      photo: photoPreview,
    });
    setName('');
    setSpecies('Cão');
    setBreed('');
    setAge('');
    setDescription('');
    setPhotoPreview(undefined);
    setModalOpen(false);
  };

  return (
    <AppShell>
      <div className="flex flex-col">
        {/* Header */}
        <header className="px-5 lg:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-body text-xs text-on-surface-variant">
              Família cadastrada
            </p>
            <h1 className="font-headline text-2xl font-bold text-on-surface">
              Meus Pets
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="min-h-[44px] inline-flex items-center gap-1.5 bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Adicionar pet</span>
          </button>
        </header>

        {/* Pets List */}
        <main className="px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pets.map((pet) => (
            <article
              key={pet.id}
              className="bg-surface-white rounded-3xl border border-outline-variant p-4 lg:p-5 shadow-sm flex flex-col justify-between gap-3.5"
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-start gap-3.5">
                  <ImgWithFallback
                    src={pet.photo}
                    alt={`${pet.name}, ${pet.breed}`}
                    fallbackLabel={pet.name}
                    className="w-20 h-20 rounded-2xl object-cover border border-outline-variant shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-title text-base font-semibold text-on-surface truncate">
                        {pet.name}
                      </h2>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold whitespace-nowrap ${statusPillClasses(
                          pet.statusTone
                        )}`}
                      >
                        {pet.exitedSafeZone ? 'Fora da área' : pet.statusLabel}
                      </span>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant">
                      {pet.species} • {pet.breed} • {pet.age}
                    </p>
                    <p className="font-body text-xs text-on-surface-variant mt-1">
                      {pet.description}
                    </p>
                  </div>
                </div>

                {pet.collarId && (
                  <div className="bg-surface-container-low rounded-2xl px-3.5 py-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface">
                      <Cpu
                        className={`w-4 h-4 ${
                          pet.species === 'Gato'
                            ? 'text-on-rosa-tint'
                            : 'text-on-azul-vibrante-tint'
                        }`}
                        aria-hidden="true"
                      />
                      Coleira {pet.collarId}
                    </span>
                    <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                      {pet.battery ?? 90}% bat.
                    </span>
                  </div>
                )}
              </div>

              <footer className="grid grid-cols-2 gap-2.5 pt-1">
                {pet.collarId ? (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate('collar', { petId: pet.id })}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-azul-vibrante text-on-azul-vibrante font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:opacity-95 cursor-pointer whitespace-nowrap"
                    >
                      <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Gerenciar coleira</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('collar', { petId: pet.id })}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-surface-white border border-outline-variant text-on-surface font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:bg-surface-container-low cursor-pointer whitespace-nowrap"
                    >
                      <History className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Histórico</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => linkCollarToPet(pet.id)}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-surface-container-low border border-outline-variant text-on-surface font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:bg-surface-container cursor-pointer whitespace-nowrap"
                    >
                      <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Vincular coleira</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('report-lost')}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-rosa-tint text-on-rosa-tint font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:opacity-90 cursor-pointer whitespace-nowrap"
                    >
                      <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Alerta rápido</span>
                    </button>
                  </>
                )}
              </footer>
            </article>
          ))}
        </main>
      </div>

      {/* Add Pet Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-pet-title"
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end lg:items-center justify-center p-0 lg:p-4"
        >
          <form
            onSubmit={handleAddPet}
            className="w-full max-w-[420px] bg-surface-white rounded-t-3xl lg:rounded-3xl p-6 flex flex-col gap-3.5 shadow-xl max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2
                id="add-pet-title"
                className="font-headline text-xl font-semibold text-on-surface"
              >
                Cadastrar novo pet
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

            <label className="border border-dashed border-outline-variant rounded-2xl p-3 bg-surface-container-low flex items-center gap-3 cursor-pointer hover:bg-surface-container transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
              />
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Prévia do pet"
                  className="w-12 h-12 rounded-xl object-cover border border-outline-variant shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-azul-vibrante-tint text-on-azul-vibrante-tint inline-flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                </div>
              )}
              <div>
                <p className="font-label text-xs font-semibold text-on-surface">
                  Foto do pet (opcional)
                </p>
                <p className="font-body text-xs text-on-surface-variant">
                  Toque para escolher uma imagem
                </p>
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-on-surface">
                Nome do pet
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Mel"
                className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">
                  Espécie
                </span>
                <select
                  value={species}
                  onChange={(e) => setSpecies(e.target.value as Species)}
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                >
                  <option value="Cão">Cão</option>
                  <option value="Gato">Gato</option>
                  <option value="Outro">Outro</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-on-surface">
                  Idade
                </span>
                <input
                  type="text"
                  required
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Ex.: 1 ano"
                  className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-on-surface">
                Raça
              </span>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="Ex.: Poodle, SRD..."
                className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-on-surface">
                Características
              </span>
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Cor, porte e sinais marcantes"
                className="w-full rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full min-h-[48px] bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-3 rounded-full mt-1 hover:opacity-95 cursor-pointer"
            >
              Salvar pet (simulação)
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
