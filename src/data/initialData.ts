import type {
  AppNotification,
  MapMarker,
  NotificationSettings,
  Pet,
  PetAlert,
  UserProfile,
} from '../types';

export const ASSETS = {
  logo: '/src/assets/images/petsync_logo_1796665685433.jpg',
  loginIllustration: '/src/assets/images/login_pets_illustration_1796665685495.jpg',
  thor: '/src/assets/images/pet_thor_1796665686514.jpg',
  luna: '/src/assets/images/pet_luna_1796665686943.jpg',
  pipoca: '/src/assets/images/pet_pipoca_1796665687290.jpg',
  collar: '/src/assets/images/ps_smart_collar_1796665687613.jpg',
  // Secondary assets hotlinked from Stitch design HTML with resilient fallbacks
  rex: 'https://lh3.googleusercontent.com/aida/ALJJyrAnQ4G-LStjBwTvsPf122HyCy6w2brrqwaEPPJk1q-xVlTmxCrvBoIMAxcVZMO5zoE1_Z_dMd1M46CMURQKzn4PnbHRtkULxEuHnATQ9jxDh1YnumPfBt5ebPGEJ3NiH0KwSk7ZIj_vWzNFT2UufzWXmPuaOpz9vkMOvKWC22WKZkcpg7QHfB6mI-pT1NT971_iPI2j_sfVzMk9kucfY4wlr_hZiaxXL8BfoJUKoDje',
  marina:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZrAnpt78rgpj3J2_T-XBS2QtNBUw0uziKjcEI3yioXBu9ZH3C7aawejIr0V2_eyvTvTKtUSWoNJovsY_yHkalVHA5zxL-esI7Ocfcy-scprUmlv5rpHfocUTqRiZDHCAx9W96GKH0elwWmO8f_qqu5OIlpPE6t0vbm6AxDVPFK1t_Ksa5z44ockDnVgOAnIZz2lLQv_910Zz_Yf7c4A6X-Dw7wINfOqSwNwWnUEDqKKtlGSA--Q',
} as const;

export const INITIAL_USER: UserProfile = {
  name: 'Marina Silva',
  email: 'marina.silva@pspet.com.br',
  phone: '(11) 98421-3309',
  neighborhood: 'Vila Mariana',
};

export const INITIAL_SETTINGS: NotificationSettings = {
  neighborAlerts: true,
  safeZoneExit: true,
};

export const INITIAL_PETS: Pet[] = [
  {
    id: 'pet-thor',
    name: 'Thor',
    species: 'Cão',
    breed: 'Golden Retriever',
    age: '3 anos',
    description: 'Pelagem dourada, dócil, mancha branca no peito.',
    photo: ASSETS.thor,
    statusLabel: 'Protegido',
    statusTone: 'success',
    collarId: 'PS-4082',
    battery: 86,
    signal: 'Estável',
    location: 'Parque Ibirapuera',
    safeZoneRadius: 150,
    ledActive: true,
    exitedSafeZone: false,
    history: [
      {
        id: 'h1',
        location: 'Parque Ibirapuera — Portão 7',
        note: 'Dentro da área segura',
        time: 'Agora',
        dotColor: 'azul-vibrante',
      },
      {
        id: 'h2',
        location: 'Rua Humberto I, 320',
        note: 'Residência do tutor',
        time: '11:30',
        dotColor: 'azul-claro',
      },
      {
        id: 'h3',
        location: 'Pet Shop Vila Mariana',
        note: 'Banho e tosa',
        time: '09:15',
        dotColor: 'rosa',
      },
    ],
  },
  {
    id: 'pet-luna',
    name: 'Luna',
    species: 'Gato',
    breed: 'Siamesa',
    age: '2 anos',
    description: 'Olhos azuis intensos, orelhas escuras, muito curiosa.',
    photo: ASSETS.luna,
    statusLabel: 'Em casa',
    statusTone: 'azul-claro',
    collarId: 'PS-5119',
    battery: 94,
    signal: 'Estável',
    location: 'Residência — Vila Mariana',
    safeZoneRadius: 100,
    ledActive: false,
    exitedSafeZone: false,
    history: [
      {
        id: 'lh1',
        location: 'Rua Humberto I, 320',
        note: 'Dentro da área segura',
        time: 'Agora',
        dotColor: 'azul-vibrante',
      },
      {
        id: 'lh2',
        location: 'Varanda Jardim',
        note: 'Descanso da tarde',
        time: '13:10',
        dotColor: 'azul-claro',
      },
    ],
  },
  {
    id: 'pet-pipoca',
    name: 'Pipoca',
    species: 'Cão',
    breed: 'SRD',
    age: '5 anos',
    description: 'Porte pequeno, branco e caramelo, orelhas caídas.',
    photo: ASSETS.pipoca,
    statusLabel: 'Sem coleira',
    statusTone: 'amarelo',
  },
];

export const INITIAL_MARKERS: MapMarker[] = [
  {
    id: 'marker-luna',
    label: 'Luna',
    title: 'Luna (Desaparecida)',
    description: 'Gata siamesa • Olhos azuis',
    locationTime: 'Rua Domingos de Morais, 410 • 14:20',
    photo: ASSETS.luna,
    status: 'Desaparecido',
    species: 'gato',
    timeframe: 'hoje',
    topPercent: 22,
    leftPercent: 54,
  },
  {
    id: 'marker-rex',
    label: 'Avistado',
    title: 'Avistamento: Buldogue',
    description: 'Cão porte médio • Coleira azul',
    locationTime: 'Av. Conselheiro Rodrigues Alves • 13:10',
    photo: ASSETS.rex,
    status: 'Avistamento',
    species: 'cao',
    timeframe: 'hoje',
    topPercent: 52,
    leftPercent: 26,
  },
  {
    id: 'marker-pipoca',
    label: 'Encontrado',
    title: 'Pet Encontrado: SRD',
    description: 'Pequeno porte • Branco e caramelo',
    locationTime: 'Praça Rosário • 11:45',
    photo: ASSETS.pipoca,
    status: 'Encontrado',
    species: 'cao',
    timeframe: '7dias',
    topPercent: 68,
    leftPercent: 74,
  },
];

export const INITIAL_ALERTS: PetAlert[] = [
  {
    id: 'alert-luna',
    petName: 'Luna',
    badgeText: 'Urgente',
    badgeTone: 'danger',
    description: 'Gata siamesa, olhos azuis, coleira rosa.',
    locationTime: 'Vila Mariana • Hoje, 14:20',
    photo: ASSETS.luna,
    urgent: true,
  },
  {
    id: 'alert-rex',
    petName: 'Rex',
    badgeText: '600 m',
    badgeTone: 'rosa-tint',
    description: 'Buldogue Francês fulvo, mancha branca no focinho.',
    locationTime: 'Paraíso • Hoje, 11:05',
    photo: ASSETS.rex,
    urgent: false,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Alerta na Vila Mariana',
    description: 'Luna (gata siamesa) vista próxima à Rua Domingos de Morais.',
    time: '14:20',
    type: 'alert',
  },
  {
    id: 'notif-2',
    title: 'Thor entrou na área segura',
    description: 'Coleira PS-4082 sincronizada com sucesso (simulação).',
    time: '12:05',
    type: 'safe',
  },
];
