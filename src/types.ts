export type ScreenId =
  | 'splash'
  | 'login'
  | 'register'
  | 'home'
  | 'pets'
  | 'collar'
  | 'map'
  | 'alerts'
  | 'report-lost'
  | 'report-found'
  | 'profile';

export type Species = 'Cão' | 'Gato' | 'Outro';
export type MarkerSpeciesFilter = 'todos' | 'cao' | 'gato';
export type MarkerTimeframe = 'hoje' | '7dias' | 'mes';
export type MarkerStatus = 'Desaparecido' | 'Avistamento' | 'Encontrado';

export interface CollarHistoryEntry {
  id: string;
  location: string;
  note: string;
  time: string;
  dotColor: 'azul-vibrante' | 'azul-claro' | 'rosa';
}

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  description: string;
  photo: string;
  statusLabel: 'Protegido' | 'Em casa' | 'Sem coleira' | 'Desaparecido' | 'Novo';
  statusTone: 'success' | 'azul-claro' | 'amarelo' | 'danger' | 'azul-vibrante';
  collarId?: string;
  battery?: number;
  signal?: string;
  location?: string;
  safeZoneRadius?: number;
  ledActive?: boolean;
  exitedSafeZone?: boolean;
  history?: CollarHistoryEntry[];
}

export interface MapMarker {
  id: string;
  label: string;
  title: string;
  description: string;
  locationTime: string;
  photo: string;
  status: MarkerStatus;
  species: 'cao' | 'gato';
  timeframe: MarkerTimeframe;
  topPercent: number;
  leftPercent: number;
}

export interface PetAlert {
  id: string;
  petName: string;
  badgeText: string;
  badgeTone: 'danger' | 'rosa-tint' | 'rosa';
  description: string;
  locationTime: string;
  photo: string;
  urgent?: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'alert' | 'safe' | 'sighting';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
}

export interface NotificationSettings {
  neighborAlerts: boolean;
  safeZoneExit: boolean;
}
