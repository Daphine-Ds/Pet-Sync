import { useState } from 'react';
import {
  BellRing,
  CheckCircle,
  Eye,
  HeartHandshake,
  Megaphone,
  Share2,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import type { PetAlert } from '../types';

function alertBadgeClasses(tone: PetAlert['badgeTone']) {
  if (tone === 'danger') {
    return 'bg-danger-container text-on-danger-container';
  }
  if (tone === 'rosa') {
    return 'bg-rosa text-on-rosa';
  }
  return 'bg-rosa-tint text-on-rosa-tint';
}

export function PetAlertaScreen() {
  const { alerts, navigate, simulateNewCommunityAlert } = usePetSync();
  const [feedback, setFeedback] = useState<string | null>(null);

  const triggerFeedback = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3500);
  };

  return (
    <AppShell>
      <div className="flex flex-col">
        {/* Header */}
        <header className="px-5 lg:px-8 pt-6 pb-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-body text-xs text-on-surface-variant">
              Rede de Vizinhos PS
            </p>
            <h1 className="font-headline text-2xl font-bold text-on-surface">
              PetAlerta
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              simulateNewCommunityAlert();
              triggerFeedback(
                'Nova notificação comunitária recebida na sua região!'
              );
            }}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rosa-tint text-on-rosa-tint font-label text-xs font-semibold border border-rosa hover:opacity-90 cursor-pointer whitespace-nowrap"
          >
            <BellRing className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Simular alerta</span>
          </button>
        </header>

        <main className="px-5 lg:px-8 flex flex-col gap-4">
          {/* Quick Report Actions */}
          <div className="grid grid-cols-2 gap-2.5 lg:max-w-md">
            <button
              type="button"
              onClick={() => navigate('report-lost')}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-rosa text-on-rosa font-label text-xs font-semibold py-2.5 px-3 rounded-full shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap"
            >
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Perdi meu pet</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('report-found')}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-surface-white border border-rosa text-on-surface font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:bg-rosa-tint/40 cursor-pointer whitespace-nowrap"
            >
              <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Encontrei um pet</span>
            </button>
          </div>

          {/* Feedback Toast */}
          {feedback && (
            <div
              role="status"
              className="bg-amarelo-pastel text-on-amarelo-pastel rounded-2xl p-3 flex items-center gap-2.5 shadow-sm"
            >
              <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="font-body text-xs text-on-amarelo-pastel">
                {feedback}
              </p>
            </div>
          )}

          {/* Alerts Feed */}
          <section
            aria-label="Alertas próximos"
            className="grid grid-cols-1 lg:grid-cols-2 gap-4"
          >
            {alerts.map((alert) => (
              <article
                key={alert.id}
                className={`bg-surface-white rounded-3xl border p-4 shadow-sm flex flex-col justify-between gap-3 ${
                  alert.badgeTone === 'rosa'
                    ? 'border-rosa'
                    : 'border-outline-variant'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <ImgWithFallback
                    src={alert.photo}
                    alt={alert.petName}
                    fallbackLabel={alert.petName}
                    className="w-20 h-20 rounded-2xl object-cover object-center bg-surface-container-low border border-outline-variant shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-title text-base font-semibold text-on-surface truncate">
                        {alert.petName}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold whitespace-nowrap ${alertBadgeClasses(
                          alert.badgeTone
                        )}`}
                      >
                        {alert.badgeText}
                      </span>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant mt-0.5">
                      {alert.description}
                    </p>
                    <p className="font-mono text-xs text-on-surface-variant mt-1.5 tabular-nums">
                      {alert.locationTime}
                    </p>
                  </div>
                </div>

                <footer className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      triggerFeedback(
                        `Avistamento de ${alert.petName} registrado! O tutor foi notificado (simulação).`
                      )
                    }
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-azul-vibrante text-on-azul-vibrante font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:opacity-95 cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Vi este animal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      triggerFeedback(
                        `Link do alerta de ${alert.petName} copiado para compartilhamento.`
                      )
                    }
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-surface-white border border-outline-variant text-on-surface font-label text-xs font-semibold py-2.5 px-3 rounded-full hover:bg-surface-container-low cursor-pointer whitespace-nowrap"
                  >
                    <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Compartilhar alerta</span>
                  </button>
                </footer>
              </article>
            ))}
          </section>
        </main>
      </div>
    </AppShell>
  );
}
