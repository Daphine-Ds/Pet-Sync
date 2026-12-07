import React, { useState } from 'react';
import {
  ArrowLeft,
  ImagePlus,
  SearchCheck,
  Send,
  Shield,
  X,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';

export function ReportFoundScreen() {
  const { navigate, showToast } = usePetSync();

  const [location, setLocation] = useState('Próximo ao Metrô Ana Rosa');
  const [date, setDate] = useState('2026-12-07');
  const [time, setTime] = useState('15:10');
  const [characteristics, setCharacteristics] = useState(
    'Gata siamesa de olhos azuis usando coleira rosa.'
  );
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [matchChecked, setMatchChecked] = useState(false);

  // Safe tutor chat sheet
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState(
    'Olá! Acabei de encontrar uma gata siamesa parecida com a Luna próximo ao Metrô Ana Rosa.'
  );

  const handlePhotoPick = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleCheckMatches = (e: React.FormEvent) => {
    e.preventDefault();
    setMatchChecked(true);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    setChatOpen(false);
    showToast(
      'Tutor notificado com segurança!',
      'Mensagem enviada via chat protegido PetSync.',
      'success'
    );
    navigate('alerts');
  };

  return (
    <AppShell hideBottomNav>
      <div className="flex flex-col">
        {/* Contextual Header */}
        <header className="px-5 lg:px-8 pt-6 pb-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('alerts')}
            aria-label="Voltar"
            className="w-11 h-11 rounded-full bg-surface-white border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="font-headline text-xl font-bold text-on-surface">
              Animal Encontrado
            </h1>
            <p className="font-body text-xs text-on-surface-variant">
              Ajude a promover o reencontro seguro
            </p>
          </div>
        </header>

        <main className="px-5 lg:px-8 flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleCheckMatches}
            className="w-full lg:col-span-7 flex flex-col gap-3.5"
          >
            <label className="bg-surface-white rounded-3xl border border-dashed border-rosa p-4 flex items-center gap-3.5 cursor-pointer hover:bg-rosa-tint/30 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoPick}
                className="sr-only"
              />
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Foto do animal encontrado"
                  className="w-14 h-14 rounded-2xl object-cover border border-outline-variant shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-rosa text-on-rosa inline-flex items-center justify-center shrink-0">
                  <ImagePlus className="w-6 h-6" aria-hidden="true" />
                </div>
              )}
              <div>
                <p className="font-title text-base font-semibold text-on-surface">
                  Foto do animal encontrado
                </p>
                <p className="font-body text-xs text-on-surface-variant">
                  {photoPreview
                    ? 'Foto selecionada (toque para alterar)'
                    : 'Facilita a comparação automática'}
                </p>
              </div>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-on-surface">
                Localização aproximada
              </span>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Data
                </span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-on-surface">
                  Horário
                </span>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-white px-3.5 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-on-surface">
                Características observadas
              </span>
              <textarea
                rows={2}
                value={characteristics}
                onChange={(e) => setCharacteristics(e.target.value)}
                className="w-full rounded-xl border border-outline-variant bg-surface-white px-4 py-2.5 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
              />
            </label>

            <div className="bg-amarelo-pastel text-on-amarelo-pastel rounded-2xl p-3.5 flex items-start gap-2.5">
              <Shield className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-label text-sm font-semibold text-on-amarelo-pastel">
                  Contato protegido PS
                </p>
                <p className="font-body text-xs text-on-amarelo-pastel">
                  Seu telefone permanece oculto; a conversa ocorre via chat seguro do aplicativo.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-rosa text-on-rosa font-label text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <SearchCheck className="w-4 h-4" aria-hidden="true" />
              <span>Verificar possíveis correspondências</span>
            </button>
          </form>

          {/* Simulated Match Result */}
          {matchChecked && (
            <section className="w-full lg:col-span-5 bg-surface-white rounded-3xl border border-azul-vibrante p-4 lg:p-5 shadow-sm flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] font-semibold text-on-azul-vibrante-tint bg-azul-vibrante-tint px-3 py-1 rounded-full">
                  92% de compatibilidade (simulação)
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  450 m
                </span>
              </div>
              <div className="flex items-center gap-3.5">
                <ImgWithFallback
                  src={ASSETS.luna}
                  alt="Luna"
                  fallbackLabel="Luna"
                  className="w-16 h-16 rounded-2xl object-cover border border-outline-variant shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h2 className="font-title text-base font-semibold text-on-surface">
                    Luna (Desaparecida hoje)
                  </h2>
                  <p className="font-body text-xs text-on-surface-variant">
                    Gata siamesa • Vila Mariana
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="w-full min-h-[46px] text-center bg-rosa text-on-rosa font-label text-sm font-semibold py-2.5 px-4 rounded-full hover:opacity-95 cursor-pointer"
              >
                Notificar tutor com segurança
              </button>
            </section>
          )}
        </main>
      </div>

      {/* Protected Chat Modal */}
      {chatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="chat-title"
          className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-xs flex items-end lg:items-center justify-center p-0 lg:p-4"
        >
          <form
            onSubmit={handleSendChat}
            className="w-full max-w-[420px] bg-surface-white rounded-t-3xl lg:rounded-3xl p-6 flex flex-col gap-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2
                  id="chat-title"
                  className="font-headline text-lg font-semibold text-on-surface"
                >
                  Chat protegido com tutor
                </h2>
                <p className="font-body text-xs text-on-surface-variant">
                  Seu número de telefone não será compartilhado
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Fechar"
                className="w-10 h-10 rounded-full bg-surface-container-low inline-flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <textarea
              rows={3}
              required
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="w-full rounded-2xl border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface focus:border-azul-vibrante focus:outline-none"
            />

            <button
              type="submit"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold py-3 rounded-full hover:opacity-95 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Enviar aviso seguro</span>
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
