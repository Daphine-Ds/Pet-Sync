import { ArrowRight, MapPin, Radio, ShieldCheck, Users } from 'lucide-react';
import { ImgWithFallback } from '../components/ImgWithFallback';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';

export function SplashScreen() {
  const { navigate } = usePetSync();

  return (
    <div className="relative min-h-screen w-full bg-surface text-on-surface overflow-hidden flex flex-col justify-center">
      {/* Decorative soft brand accents */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-azul-claro-tint opacity-80 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-36 -left-24 w-56 h-56 rounded-full bg-rosa-tint opacity-80 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-20 -right-14 w-44 h-44 rounded-full bg-amarelo-pastel opacity-70 pointer-events-none"
      />

      <main className="relative z-10 w-full max-w-[420px] lg:max-w-5xl mx-auto min-h-screen lg:min-h-0 px-5 lg:px-10 py-10 flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 justify-between">
        {/* Top / Mobile Status Strip */}
        <div className="flex items-center justify-between lg:col-span-12 lg:mb-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-outline-variant font-label text-[11px] font-semibold text-on-surface-variant">
            <ShieldCheck
              className="w-3.5 h-3.5 text-on-azul-vibrante-tint"
              aria-hidden="true"
            />
            Proteção Inteligente Pet
          </span>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            v2.4
          </span>
        </div>

        {/* Brand Showcase Column */}
        <section className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 my-auto py-6 lg:col-span-7">
          <div className="flex items-center justify-center lg:justify-start">
            <ImgWithFallback
              src={ASSETS.logo}
              alt="Logo PetSync"
              className="w-44 h-44 lg:w-48 lg:h-48 object-contain mix-blend-multiply brightness-105 contrast-105"
            />
          </div>

          <div className="flex flex-col gap-3 max-w-md">
            <h1 className="font-headline text-[32px] lg:text-[44px] leading-tight tracking-tight font-bold text-on-surface text-balance">
              PetSync
            </h1>
            <p className="font-body text-sm lg:text-base text-on-surface-variant text-pretty leading-relaxed">
              &ldquo;Tecnologia que aproxima quem nunca deveria ficar longe.&rdquo;
            </p>
          </div>

          {/* Subtle transition indicator */}
          <div className="flex items-center gap-2 pt-1">
            <span className="w-8 h-1.5 rounded-full bg-azul-vibrante" />
            <span className="w-2 h-1.5 rounded-full bg-rosa" />
            <span className="w-2 h-1.5 rounded-full bg-azul-claro" />
          </div>

          {/* Desktop Feature Highlights */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-3 w-full pt-2">
            <div className="bg-surface-white rounded-2xl border border-outline-variant p-3.5 flex flex-col gap-1.5">
              <Radio className="w-4 h-4 text-on-azul-vibrante-tint" aria-hidden="true" />
              <p className="font-label text-xs font-semibold text-on-surface">
                Coleira PS
              </p>
              <p className="font-body text-xs text-on-surface-variant">
                Área segura e LED noturno
              </p>
            </div>
            <div className="bg-surface-white rounded-2xl border border-outline-variant p-3.5 flex flex-col gap-1.5">
              <MapPin className="w-4 h-4 text-on-rosa-tint" aria-hidden="true" />
              <p className="font-label text-xs font-semibold text-on-surface">
                Mapa vivo
              </p>
              <p className="font-body text-xs text-on-surface-variant">
                Avistamentos por espécie
              </p>
            </div>
            <div className="bg-surface-white rounded-2xl border border-outline-variant p-3.5 flex flex-col gap-1.5">
              <Users className="w-4 h-4 text-on-success-container" aria-hidden="true" />
              <p className="font-label text-xs font-semibold text-on-surface">
                PetAlerta
              </p>
              <p className="font-body text-xs text-on-surface-variant">
                Rede ativa de vizinhos
              </p>
            </div>
          </div>
        </section>

        {/* Action Card / Footer */}
        <footer className="lg:col-span-5 lg:bg-surface-white lg:rounded-3xl lg:border lg:border-outline-variant lg:p-7 lg:shadow-sm flex flex-col gap-4">
          <div className="hidden lg:block mb-1">
            <img
              src={ASSETS.loginIllustration}
              alt="Ilustração minimalista de um cachorro e um gato lado a lado"
              className="w-full h-40 object-cover rounded-2xl border border-outline-variant"
            />
            <h2 className="font-headline text-xl font-bold text-on-surface mt-4">
              Cuidado conectado em tempo real
            </h2>
            <p className="font-body text-xs text-on-surface-variant mt-1">
              Acesse sua conta para monitorar coleiras inteligentes, áreas seguras e alertas do bairro.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('login')}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-azul-vibrante text-on-azul-vibrante font-label text-sm font-semibold px-6 py-3.5 rounded-full shadow-sm hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <span>Começar agora</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate('home')}
            className="w-full min-h-[44px] inline-flex items-center justify-center py-2.5 px-4 rounded-full font-label text-sm font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Entrar direto no painel</span>
          </button>
        </footer>
      </main>
    </div>
  );
}
