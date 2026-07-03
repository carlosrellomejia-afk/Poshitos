import { Ionicons } from '@expo/vector-icons';

export type Feature = {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
  description: string;
  group: 'Recuerdos' | 'Conexión' | 'Planes' | 'Ti y tu pareja' | 'Cuenta';
};

export const features: Feature[] = [
  {
    id: 'calendar',
    label: 'Calendario',
    icon: 'calendar-outline',
    route: '/(tabs)/calendar',
    description: 'Aniversarios, citas y recordatorios importantes.',
    group: 'Planes',
  },
  {
    id: 'timeline',
    label: 'Timeline',
    icon: 'heart-outline',
    route: '/(tabs)/timeline',
    description: 'La historia de su relación, momento a momento.',
    group: 'Recuerdos',
  },
  {
    id: 'diary',
    label: 'Diario',
    icon: 'book-outline',
    route: '/(tabs)/diary',
    description: 'Escriban juntos cómo fue cada día.',
    group: 'Conexión',
  },
  {
    id: 'album',
    label: 'Álbum',
    icon: 'images-outline',
    route: '/album',
    description: 'Galería inteligente organizada por fecha y lugar.',
    group: 'Recuerdos',
  },
  {
    id: 'letters',
    label: 'Cartas',
    icon: 'mail-outline',
    route: '/letters',
    description: 'Cartas que se abren en el momento justo.',
    group: 'Conexión',
  },
  {
    id: 'mood',
    label: 'Estado de ánimo',
    icon: 'happy-outline',
    route: '/mood',
    description: 'Registren cómo se sienten cada día.',
    group: 'Conexión',
  },
  {
    id: 'bucket-list',
    label: 'Bucket List',
    icon: 'rocket-outline',
    route: '/bucket-list',
    description: 'Sueños por cumplir juntos.',
    group: 'Planes',
  },
  {
    id: 'date-idea',
    label: 'Sorpréndeme',
    icon: 'shuffle-outline',
    route: '/date-idea',
    description: 'Generador de ideas para su próxima cita.',
    group: 'Planes',
  },
  {
    id: 'places',
    label: 'Lugares',
    icon: 'map-outline',
    route: '/places',
    description: 'Mapa de todo lo que han visitado juntos.',
    group: 'Recuerdos',
  },
  {
    id: 'wishlist',
    label: 'Wishlist',
    icon: 'gift-outline',
    route: '/wishlist',
    description: 'Listas privadas de deseos.',
    group: 'Ti y tu pareja',
  },
  {
    id: 'music',
    label: 'Música',
    icon: 'musical-notes-outline',
    route: '/music',
    description: 'Las canciones que marcan su historia.',
    group: 'Recuerdos',
  },
  {
    id: 'quiz',
    label: 'Quiz de pareja',
    icon: 'help-circle-outline',
    route: '/quiz',
    description: '¿Qué tanto se conocen?',
    group: 'Conexión',
  },
  {
    id: 'games',
    label: 'Minijuegos',
    icon: 'game-controller-outline',
    route: '/games',
    description: 'Memorama, trivia y más.',
    group: 'Conexión',
  },
  {
    id: 'reasons',
    label: 'Razones para amarte',
    icon: 'sparkles-outline',
    route: '/reasons',
    description: 'Una razón nueva cada día.',
    group: 'Ti y tu pareja',
  },
  {
    id: 'stats',
    label: 'Estadísticas',
    icon: 'stats-chart-outline',
    route: '/stats',
    description: 'Su relación en números.',
    group: 'Recuerdos',
  },
  {
    id: 'time-capsule',
    label: 'Cápsula del tiempo',
    icon: 'time-outline',
    route: '/time-capsule',
    description: 'Mensajes para abrir en el futuro.',
    group: 'Conexión',
  },
  {
    id: 'achievements',
    label: 'Logros',
    icon: 'trophy-outline',
    route: '/achievements',
    description: 'Insignias por cada hito alcanzado.',
    group: 'Ti y tu pareja',
  },
  {
    id: 'year-wrap',
    label: 'Resumen del año',
    icon: 'albums-outline',
    route: '/year-wrap',
    description: 'Su año juntos, estilo Wrapped.',
    group: 'Recuerdos',
  },
  {
    id: 'ai',
    label: 'Asistente IA',
    icon: 'chatbubble-ellipses-outline',
    route: '/ai',
    description: 'Ideas, cartas y recordatorios con IA.',
    group: 'Ti y tu pareja',
  },
  {
    id: 'settings',
    label: 'Ajustes',
    icon: 'settings-outline',
    route: '/settings',
    description: 'Seguridad, tema y personalización.',
    group: 'Cuenta',
  },
];

export const homeQuickAccess = ['timeline', 'letters', 'mood', 'bucket-list', 'date-idea', 'places', 'music', 'reasons'];
