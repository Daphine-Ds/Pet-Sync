import React from 'react';
import {
  Bell,
  BellRing,
  CheckCircle2,
  HeartHandshake,
  Home,
  MapPin,
  Megaphone,
  PawPrint,
  Radio,
  User,
} from 'lucide-react';
import { usePetSync } from '../context/PetSyncContext';
import { ASSETS } from '../data/initialData';
import type { ScreenId } from '../types';
import { ImgWithFallback } from './ImgWithFallback';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  matches: ScreenId[];
}

const PRIMARY_NAV: NavItem[] = [
  { id: 'home', label: 'Início', icon: Home, matches: ['home'] },
  { id: 'map', label: 'Mapa', icon: MapPin, matches: ['map'] },
  { id: 'pets', label: 'Meus Pets', icon: PawPrint, matches: ['pets', 'collar'] },
  {
    id: 'alerts',
    label: 'Alertas',
    icon: Bell,
    matches: ['alerts', 'report-lost', 'report-found'],
  },
  { id: 'profile', label: 'Perfil', icon: User, matches: ['profile'] },
];

export function AppShell({
  children,
  hideBottomNav = false,
}: {
  children: React.ReactNode;
  hideBottomNav?: boolean;
}) {
  const { screen, navigate, user, pets, toast } = usePetSync();

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex flex-col lg:flex-row">
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 bg-surface-white border-r border-outline-variant sticky top-0 h-screen px-5 py-6 justify-between">
        <div className="flex flex-col gap-7">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <ImgWithFallback
              src={ASSETS.logo}
              alt="Logo PetSync"
              className="w-11 h-11 object-contain mix-blend-multiply shrink-0"
            />
            <div>
              <span className="font-headline text-headline-md text-on-surface block leading-none">
                PetSync
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Proteção Inteligente
              </span>
            </div>
          </button>

          {/* Primary Navigation Links */}
          <nav aria-label="Navegação desktop" className="flex flex-col gap-1.5">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = item.matches.includes(screen);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-amarelo-pastel text-on-amarelo-pastel shadow-xs'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden={true} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => navigate('collar')}
              aria-current={screen === 'collar' ? 'page' : undefined}
              className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                screen === 'collar'
                  ? 'bg-azul-vibrante-tint text-on-azul-vibrante-tint'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <Radio className="w-5 h-5 shrink-0" aria-hidden={true} />
              <span>Coleira PS</span>
            </button>
          </nav>

          {/* Quick Emergency Shortcuts */}
          <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
            <button
              type="button"
              onClick={() => navigate('report-lost')}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-rosa text-on-rosa font-label text-label-sm px-4 py-2.5 rounded-full hover:opacity-95 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
            >
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden={true} />
              <span>Registrar pet perdido</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('report-found')}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-sm px-4 py-2.5 rounded-full hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden={true} />
              <span>Animal encontrado</span>
            </button>
          </div>
        </div>

        {/* User Footer Card */}
        <button
          type="button"
          onClick={() => navigate('profile')}
          className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors text-left cursor-pointer"
        >
          <ImgWithFallback
            src={ASSETS.marina}
            alt={user.name}
            fallbackType="user"
            fallbackLabel={user.name}
            className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="font-label text-label-sm text-on-surface truncate">
              {user.name}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant truncate">
              {user.neighborhood} · {pets.length} pets
            </p>
          </div>
        </button>
      </aside>

      {/* Main Content Region */}
      <div
        className={`flex-1 min-w-0 w-full mx-auto max-w-[430px] lg:max-w-5xl ${
          hideBottomNav ? 'pb-10' : 'pb-24 lg:pb-10'
        }`}
      >
        {children}
      </div>

      {/* Global Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-4 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 z-50 w-[min(350px,calc(100vw-32px))] rounded-2xl p-3.5 shadow-lg flex items-center gap-3 transition-all ${
            toast.tone === 'amarelo'
              ? 'bg-amarelo-pastel text-on-amarelo-pastel border border-outline-variant'
              : toast.tone === 'success'
                ? 'bg-success-container text-on-success-container border border-success/20'
                : 'bg-on-surface text-surface-white'
          }`}
        >
          <div
            className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 ${
              toast.tone === 'amarelo'
                ? 'bg-surface-white text-on-amarelo-pastel'
                : toast.tone === 'success'
                  ? 'bg-success text-on-success'
                  : 'bg-rosa text-on-rosa'
            }`}
          >
            {toast.tone === 'amarelo' || toast.tone === 'success' ? (
              <CheckCircle2 className="w-4 h-4" aria-hidden={true} />
            ) : (
              <BellRing className="w-4 h-4" aria-hidden={true} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-label text-label-sm truncate">{toast.title}</p>
            {toast.subtitle && (
              <p
                className={`font-body text-body-sm leading-snug ${
                  toast.tone === 'dark' ? 'text-azul-claro' : 'opacity-90'
                }`}
              >
                {toast.subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation Bar */}
      {!hideBottomNav && (
        <nav
          aria-label="Navegação principal"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 max-w-[430px] mx-auto bg-surface-white/95 backdrop-blur-md border-t border-outline-variant px-2 py-1.5"
        >
          <ul className="grid grid-cols-5 items-center">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = item.matches.includes(screen);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full min-h-[48px] flex flex-col items-center justify-center gap-1 py-1 cursor-pointer transition-colors ${
                      isActive
                        ? 'text-on-surface'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full transition-colors ${
                        isActive ? 'bg-amarelo-pastel text-on-amarelo-pastel' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden={true} />
                    </span>
                    <span
                      className={`font-label text-[11px] leading-tight whitespace-nowrap ${
                        isActive ? 'font-semibold text-on-surface' : 'font-medium'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
