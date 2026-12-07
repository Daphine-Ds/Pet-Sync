import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ASSETS,
  INITIAL_ALERTS,
  INITIAL_MARKERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PETS,
  INITIAL_SETTINGS,
  INITIAL_USER,
} from '../data/initialData';
import type {
  AppNotification,
  MapMarker,
  NotificationSettings,
  Pet,
  PetAlert,
  ScreenId,
  Species,
  UserProfile,
} from '../types';

interface ToastState {
  title: string;
  subtitle?: string;
  tone?: 'dark' | 'amarelo' | 'success';
}

interface PersistedState {
  pets: Pet[];
  markers: MapMarker[];
  alerts: PetAlert[];
  notifications: AppNotification[];
  user: UserProfile;
  settings: NotificationSettings;
  selectedCollarPetId: string;
}

const STORAGE_KEY = 'petsync_app_state_v1';

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.pets && parsed.markers && parsed.alerts && parsed.user) {
        return {
          pets: parsed.pets,
          markers: parsed.markers,
          alerts: parsed.alerts,
          notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
          user: parsed.user,
          settings: parsed.settings ?? INITIAL_SETTINGS,
          selectedCollarPetId: parsed.selectedCollarPetId ?? 'pet-thor',
        };
      }
    }
  } catch {
    // Ignore invalid storage
  }
  return {
    pets: INITIAL_PETS,
    markers: INITIAL_MARKERS,
    alerts: INITIAL_ALERTS,
    notifications: INITIAL_NOTIFICATIONS,
    user: INITIAL_USER,
    settings: INITIAL_SETTINGS,
    selectedCollarPetId: 'pet-thor',
  };
}

interface NewPetInput {
  name: string;
  species: Species;
  breed?: string;
  age: string;
  description: string;
  photo?: string;
}

interface NewSightingInput {
  location: string;
  time: string;
  species: 'cao' | 'gato';
  photo?: string;
}

interface LostReportInput {
  name: string;
  species: Species;
  breed: string;
  characteristics: string;
  lastLocation: string;
  date: string;
  notes: string;
  photo?: string;
}

interface PetSyncContextValue {
  screen: ScreenId;
  navigate: (next: ScreenId, options?: { petId?: string }) => void;
  pets: Pet[];
  markers: MapMarker[];
  alerts: PetAlert[];
  notifications: AppNotification[];
  user: UserProfile;
  settings: NotificationSettings;
  selectedCollarPetId: string;
  setSelectedCollarPetId: (petId: string) => void;
  toast: ToastState | null;
  showToast: (title: string, subtitle?: string, tone?: ToastState['tone']) => void;
  addPet: (input: NewPetInput) => void;
  linkCollarToPet: (petId: string) => void;
  toggleCollarLed: (petId: string) => void;
  updateCollarRadius: (petId: string, radius: number) => void;
  toggleCollarExitSimulation: (petId: string) => void;
  addSighting: (input: NewSightingInput) => MapMarker;
  publishLostAlert: (input: LostReportInput) => void;
  simulateNewCommunityAlert: () => void;
  simulateDashboardNotification: () => void;
  updateSettings: (patch: Partial<NotificationSettings>) => void;
  loginOrRegister: (userPatch?: Partial<UserProfile>) => void;
  logout: () => void;
}

const PetSyncContext = createContext<PetSyncContextValue | null>(null);

export function PetSyncProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>('splash');
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (title: string, subtitle?: string, tone: ToastState['tone'] = 'dark') => {
    setToast({ title, subtitle, tone });
  };

  const navigate = (next: ScreenId, options?: { petId?: string }) => {
    if (options?.petId) {
      setState((prev) => ({ ...prev, selectedCollarPetId: options.petId! }));
    }
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const setSelectedCollarPetId = (petId: string) => {
    setState((prev) => ({ ...prev, selectedCollarPetId: petId }));
  };

  const addPet = (input: NewPetInput) => {
    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      name: input.name,
      species: input.species,
      breed: input.breed?.trim() || (input.species === 'Gato' ? 'SRD' : 'SRD'),
      age: input.age,
      description: input.description,
      photo:
        input.photo ||
        (input.species === 'Gato' ? ASSETS.luna : ASSETS.rex),
      statusLabel: 'Novo',
      statusTone: 'azul-vibrante',
    };
    setState((prev) => ({
      ...prev,
      pets: [newPet, ...prev.pets],
    }));
    showToast(`${newPet.name} adicionado!`, 'Cadastro salvo na sua família PetSync.', 'amarelo');
  };

  const linkCollarToPet = (petId: string) => {
    const randomCode = `PS-${Math.floor(6000 + Math.random() * 3500)}`;
    setState((prev) => ({
      ...prev,
      selectedCollarPetId: petId,
      pets: prev.pets.map((p) =>
        p.id === petId
          ? {
              ...p,
              collarId: p.collarId || randomCode,
              battery: p.battery ?? 98,
              signal: 'Estável',
              location: 'Vila Mariana — Residência',
              safeZoneRadius: p.safeZoneRadius ?? 150,
              ledActive: true,
              exitedSafeZone: false,
              statusLabel: 'Protegido',
              statusTone: 'success',
              history: p.history ?? [
                {
                  id: `h-${Date.now()}`,
                  location: 'Rua Humberto I, 320',
                  note: 'Coleira vinculada (simulação)',
                  time: 'Agora',
                  dotColor: 'azul-vibrante',
                },
              ],
            }
          : p
      ),
    }));
    showToast('Coleira vinculada com sucesso!', `Dispositivo ${randomCode} ativo.`, 'success');
  };

  const toggleCollarLed = (petId: string) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.map((p) =>
        p.id === petId ? { ...p, ledActive: !p.ledActive } : p
      ),
    }));
  };

  const updateCollarRadius = (petId: string, radius: number) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.map((p) =>
        p.id === petId ? { ...p, safeZoneRadius: radius } : p
      ),
    }));
  };

  const toggleCollarExitSimulation = (petId: string) => {
    setState((prev) => {
      const target = prev.pets.find((p) => p.id === petId);
      const nextExited = !target?.exitedSafeZone;
      const nowTime = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });

      const newNotif: AppNotification | null =
        nextExited && target
          ? {
              id: `notif-${Date.now()}`,
              title: `${target.name} saiu da área segura`,
              description: `Afastamento detectado a 180m do perímetro (${target.collarId}).`,
              time: nowTime,
              type: 'alert',
            }
          : null;

      return {
        ...prev,
        pets: prev.pets.map((p) =>
          p.id === petId ? { ...p, exitedSafeZone: nextExited } : p
        ),
        notifications: newNotif
          ? [newNotif, ...prev.notifications].slice(0, 8)
          : prev.notifications,
      };
    });
  };

  const addSighting = (input: NewSightingInput): MapMarker => {
    const offsets = [
      { top: 36, left: 78 },
      { top: 44, left: 42 },
      { top: 72, left: 38 },
      { top: 28, left: 28 },
    ];
    const slot = offsets[state.markers.length % offsets.length];
    const marker: MapMarker = {
      id: `marker-${Date.now()}`,
      label: 'Novo',
      title: 'Novo Avistamento',
      description: 'Registrado agora por você',
      locationTime: `${input.location} • ${input.time}`,
      photo: input.photo || (input.species === 'gato' ? ASSETS.luna : ASSETS.rex),
      status: 'Avistamento',
      species: input.species,
      timeframe: 'hoje',
      topPercent: slot.top,
      leftPercent: slot.left,
    };

    setState((prev) => ({
      ...prev,
      markers: [marker, ...prev.markers],
    }));
    showToast('Avistamento publicado no mapa!', input.location, 'amarelo');
    return marker;
  };

  const publishLostAlert = (input: LostReportInput) => {
    const nowTime = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const photo =
      input.photo ||
      (input.species === 'Gato' ? ASSETS.luna : ASSETS.pipoca);

    const newAlert: PetAlert = {
      id: `alert-${Date.now()}`,
      petName: input.name,
      badgeText: 'Urgente',
      badgeTone: 'danger',
      description: `${input.species} ${input.breed}, ${input.characteristics}.`,
      locationTime: `${input.lastLocation} • Hoje, ${nowTime}`,
      photo,
      urgent: true,
    };

    const newMarker: MapMarker = {
      id: `marker-lost-${Date.now()}`,
      label: input.name,
      title: `${input.name} (Desaparecido)`,
      description: `${input.species} ${input.breed} • ${input.characteristics}`,
      locationTime: `${input.lastLocation} • ${nowTime}`,
      photo,
      status: 'Desaparecido',
      species: input.species === 'Gato' ? 'gato' : 'cao',
      timeframe: 'hoje',
      topPercent: 34,
      leftPercent: 64,
    };

    const newNotif: AppNotification = {
      id: `notif-lost-${Date.now()}`,
      title: `Alerta ativado: ${input.name}`,
      description: `Publicado para vizinhos próximos em ${input.lastLocation}.`,
      time: nowTime,
      type: 'alert',
    };

    setState((prev) => ({
      ...prev,
      alerts: [newAlert, ...prev.alerts],
      markers: [newMarker, ...prev.markers],
      notifications: [newNotif, ...prev.notifications].slice(0, 8),
      pets: prev.pets.map((p) =>
        p.name.toLowerCase() === input.name.trim().toLowerCase()
          ? { ...p, statusLabel: 'Desaparecido', statusTone: 'danger' }
          : p
      ),
    }));
  };

  const simulateNewCommunityAlert = () => {
    const newAlert: PetAlert = {
      id: `alert-sim-${Date.now()}`,
      petName: 'Bolinha',
      badgeText: 'Novo alerta',
      badgeTone: 'rosa',
      description: 'Cão pequeno branco e caramelo, muito amigável.',
      locationTime: 'Aclimação • Agora mesmo',
      photo: ASSETS.pipoca,
      urgent: false,
    };
    setState((prev) => ({
      ...prev,
      alerts: [newAlert, ...prev.alerts],
    }));
    showToast('Nova notificação comunitária recebida na sua região!', undefined, 'amarelo');
  };

  const simulateDashboardNotification = () => {
    const nowTime = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const notif: AppNotification = {
      id: `notif-sim-${Date.now()}`,
      title: 'Novo avistamento simulado!',
      description: 'Vizinho registrou um pet encontrado a 400m.',
      time: nowTime,
      type: 'sighting',
    };
    setState((prev) => ({
      ...prev,
      notifications: [notif, ...prev.notifications].slice(0, 8),
    }));
    showToast('Novo avistamento simulado!', 'Vizinho registrou um pet encontrado a 400m.', 'dark');
  };

  const updateSettings = (patch: Partial<NotificationSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const loginOrRegister = (userPatch?: Partial<UserProfile>) => {
    if (userPatch && (userPatch.name || userPatch.email || userPatch.phone)) {
      setState((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          ...userPatch,
        },
      }));
    }
    navigate('home');
  };

  const logout = () => {
    navigate('login');
  };

  return (
    <PetSyncContext.Provider
      value={{
        screen,
        navigate,
        pets: state.pets,
        markers: state.markers,
        alerts: state.alerts,
        notifications: state.notifications,
        user: state.user,
        settings: state.settings,
        selectedCollarPetId: state.selectedCollarPetId,
        setSelectedCollarPetId,
        toast,
        showToast,
        addPet,
        linkCollarToPet,
        toggleCollarLed,
        updateCollarRadius,
        toggleCollarExitSimulation,
        addSighting,
        publishLostAlert,
        simulateNewCommunityAlert,
        simulateDashboardNotification,
        updateSettings,
        loginOrRegister,
        logout,
      }}
    >
      {children}
    </PetSyncContext.Provider>
  );
}

export function usePetSync() {
  const ctx = useContext(PetSyncContext);
  if (!ctx) {
    throw new Error('usePetSync must be used within PetSyncProvider');
  }
  return ctx;
}
