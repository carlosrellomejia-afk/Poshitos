export const couple = {
  nameA: 'Sofía',
  nameB: 'Carlos',
  relationshipStart: new Date(2021, 1, 14, 17, 30),
};

export const dailyQuotes = [
  'El amor no se trata de contar los días, sino de hacer que los días cuenten.',
  'Contigo hasta lo ordinario se siente extraordinario.',
  'Cada recuerdo contigo es una razón más para seguir escribiendo esta historia.',
  'No busco la relación perfecta, busco a alguien con quien construir algo real.',
  'Eres mi lugar favorito para llegar cada día.',
  'El hogar no es un lugar, eres tú.',
  'Nuestra historia es mi capítulo favorito.',
];

export type CalendarEventType = 'anniversary' | 'birthday' | 'date' | 'trip' | 'reminder' | 'other';

export type CalendarEvent = {
  id: string;
  title: string;
  date: Date;
  type: CalendarEventType;
  notes?: string;
  reminder?: boolean;
};

const today = new Date();
const inDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
};

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'ev1',
    title: 'Cena de aniversario',
    date: inDays(6),
    type: 'anniversary',
    notes: 'Reservar en el restaurante italiano de siempre.',
    reminder: true,
  },
  {
    id: 'ev2',
    title: 'Cumpleaños de Carlos',
    date: new Date(today.getFullYear() + (today.getMonth() > 8 ? 1 : 0), 8, 22),
    type: 'birthday',
    reminder: true,
  },
  {
    id: 'ev3',
    title: 'Cita: cine + helado',
    date: inDays(2),
    type: 'date',
  },
  {
    id: 'ev4',
    title: 'Viaje a la playa',
    date: inDays(24),
    type: 'trip',
    notes: '4 días, salir viernes temprano.',
  },
  {
    id: 'ev5',
    title: 'Llamar para reservar terapia de pareja',
    date: inDays(1),
    type: 'reminder',
  },
];

export type TimelineEvent = {
  id: string;
  title: string;
  date: Date;
  description: string;
  emoji: string;
  location?: string;
  photo?: string;
};

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'tl1',
    title: 'Primer mensaje',
    date: new Date(2021, 0, 3),
    description: '"Hola, vi que también te gusta el café de esa cafetería rara del centro" — así empezó todo.',
    emoji: '💬',
    location: 'Instagram',
  },
  {
    id: 'tl2',
    title: 'Primera cita',
    date: new Date(2021, 0, 20),
    description: 'Café que se convirtió en cinco horas de conversación sin darnos cuenta.',
    emoji: '☕️',
    location: 'Café Luna',
  },
  {
    id: 'tl3',
    title: 'Primer beso',
    date: new Date(2021, 1, 1),
    description: 'Bajo la lluvia, esperando un taxi que nunca llegó a tiempo (por suerte).',
    emoji: '💋',
    location: 'Parque Central',
  },
  {
    id: 'tl4',
    title: 'Inicio de la relación',
    date: new Date(2021, 1, 14),
    description: 'Nos hicimos "oficiales" un 14 de febrero. No pudo ser más perfecto.',
    emoji: '❤️',
  },
  {
    id: 'tl5',
    title: 'Primer viaje juntos',
    date: new Date(2021, 6, 10),
    description: 'Tres días en la montaña, una tienda de campaña y muchas fotos torpes.',
    emoji: '🏔️',
    location: 'Valle Escondido',
  },
  {
    id: 'tl6',
    title: 'Primer aniversario',
    date: new Date(2022, 1, 14),
    description: 'Un año, y se sintió como si apenas empezáramos.',
    emoji: '🎉',
  },
];

export type JournalEntry = {
  id: string;
  author: 'A' | 'B';
  date: Date;
  text: string;
  mood: MoodKey;
  weather?: string;
  location?: string;
  photo?: string;
};

export const journalEntries: JournalEntry[] = [
  {
    id: 'j1',
    author: 'A',
    date: inDays(0),
    text: 'Hoy cocinamos juntos por primera vez en semanas y quemamos el arroz, pero me reí tanto que no importó.',
    mood: 'happy',
    weather: 'Soleado',
    location: 'Casa',
  },
  {
    id: 'j2',
    author: 'B',
    date: inDays(-1),
    text: 'Día pesado en el trabajo, pero llegar y verte ya lo arregló todo.',
    mood: 'okay',
    weather: 'Nublado',
  },
  {
    id: 'j3',
    author: 'A',
    date: inDays(-3),
    text: 'Caminata larga hablando de nuestros planes para el próximo año. Me siento muy afortunada.',
    mood: 'amazing',
    weather: 'Templado',
    location: 'Parque Central',
  },
];

export type MoodKey = 'amazing' | 'happy' | 'okay' | 'low' | 'hard';

export const moodMeta: Record<MoodKey, { emoji: string; label: string }> = {
  amazing: { emoji: '🤩', label: 'Increíble' },
  happy: { emoji: '🙂', label: 'Feliz' },
  okay: { emoji: '😐', label: 'Normal' },
  low: { emoji: '😔', label: 'Bajo' },
  hard: { emoji: '😣', label: 'Difícil' },
};

export type LetterCategory =
  | 'missing-you'
  | 'sad'
  | 'anniversary'
  | 'future'
  | 'custom';

export const letterCategoryMeta: Record<LetterCategory, { label: string; icon: string }> = {
  'missing-you': { label: 'Ábrela cuando me extrañes', icon: '🤍' },
  sad: { label: 'Ábrela cuando estés triste', icon: '🌧️' },
  anniversary: { label: 'Ábrela en nuestro aniversario', icon: '🥂' },
  future: { label: 'Ábrela dentro de un año', icon: '⏳' },
  custom: { label: 'Carta personalizada', icon: '✉️' },
};

export type Letter = {
  id: string;
  title: string;
  category: LetterCategory;
  from: 'A' | 'B';
  unlockDate: Date;
  body: string;
};

export const letters: Letter[] = [
  {
    id: 'l1',
    title: 'Para cuando me extrañes',
    category: 'missing-you',
    from: 'A',
    unlockDate: inDays(-30),
    body: 'Si estás leyendo esto es porque me extrañas. Recuerda que aunque no esté ahí, siempre estoy pensando en ti...',
  },
  {
    id: 'l2',
    title: 'Nuestro segundo aniversario',
    category: 'anniversary',
    from: 'B',
    unlockDate: new Date(2023, 1, 14),
    body: 'Dos años y sigo eligiéndote cada día...',
  },
  {
    id: 'l3',
    title: 'Para dentro de un año',
    category: 'future',
    from: 'A',
    unlockDate: inDays(200),
    body: '',
  },
  {
    id: 'l4',
    title: 'Cuando estés triste',
    category: 'sad',
    from: 'B',
    unlockDate: inDays(5),
    body: '',
  },
];

export type BucketListItem = {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  estimatedDate?: Date;
  status: 'planned' | 'in-progress' | 'done';
  progress: number;
};

export const bucketList: BucketListItem[] = [
  { id: 'b1', title: 'Ver la aurora boreal', priority: 'high', status: 'planned', progress: 0.1 },
  { id: 'b2', title: 'Aprender a bailar salsa', priority: 'medium', status: 'in-progress', progress: 0.4 },
  { id: 'b3', title: 'Adoptar un perrito', priority: 'high', status: 'in-progress', progress: 0.7 },
  { id: 'b4', title: 'Recorrer la costa en auto', priority: 'medium', status: 'planned', progress: 0 },
  { id: 'b5', title: 'Construir nuestra casa', priority: 'high', status: 'planned', progress: 0.15 },
  { id: 'b6', title: 'Correr una carrera 10k juntos', priority: 'low', status: 'done', progress: 1 },
];

export type Place = {
  id: string;
  name: string;
  category: 'Restaurante' | 'Cafetería' | 'Viaje' | 'Parque' | 'Museo';
  rating: number;
  date: Date;
  comment: string;
};

export const places: Place[] = [
  { id: 'p1', name: 'Café Luna', category: 'Cafetería', rating: 5, date: new Date(2021, 0, 20), comment: 'Nuestro lugar de la primera cita.' },
  { id: 'p2', name: 'Trattoria Bella', category: 'Restaurante', rating: 4.5, date: inDays(-40), comment: 'La pasta trufada es imperdible.' },
  { id: 'p3', name: 'Valle Escondido', category: 'Viaje', rating: 5, date: new Date(2021, 6, 10), comment: 'El mejor primer viaje que pudimos pedir.' },
  { id: 'p4', name: 'Museo de Arte Moderno', category: 'Museo', rating: 4, date: inDays(-90), comment: 'Fuimos un domingo lluvioso, perfecto plan.' },
];

export type WishlistCategory = 'Regalos' | 'Restaurantes' | 'Películas' | 'Libros' | 'Flores' | 'Tecnología' | 'Ropa';

export type WishlistItem = {
  id: string;
  title: string;
  category: WishlistCategory;
  owner: 'A' | 'B';
};

export const wishlist: WishlistItem[] = [
  { id: 'w1', title: 'Cámara instantánea', category: 'Tecnología', owner: 'A' },
  { id: 'w2', title: 'Zapatillas para correr', category: 'Ropa', owner: 'B' },
  { id: 'w3', title: 'Reservar el restaurante nuevo del centro', category: 'Restaurantes', owner: 'A' },
  { id: 'w4', title: 'Colección completa de Murakami', category: 'Libros', owner: 'B' },
];

export type Song = {
  id: string;
  title: string;
  artist: string;
  date: Date;
  reason: string;
  note?: string;
  link?: string;
};

export const songs: Song[] = [
  { id: 's1', title: 'Perfect', artist: 'Ed Sheeran', date: new Date(2021, 1, 14), reason: 'Nuestra canción de la primera cita', note: 'Sonaba en el café cuando nos dimos cuenta.' },
  { id: 's2', title: 'A Thousand Years', artist: 'Christina Perri', date: new Date(2021, 6, 10), reason: 'El viaje a la montaña' },
  { id: 's3', title: 'Just the Way You Are', artist: 'Bruno Mars', date: inDays(-60), reason: 'La cantamos mal en el auto y fue perfecto' },
];

export const reasonsToLove: { id: string; author: 'A' | 'B'; text: string }[] = [
  { id: 'r1', author: 'A', text: 'Porque siempre guardas el último pedazo de postre para mí.' },
  { id: 'r2', author: 'B', text: 'Porque te ríes de tus propios chistes antes de terminarlos.' },
  { id: 'r3', author: 'A', text: 'Porque haces que cualquier plan aburrido se vuelva divertido.' },
  { id: 'r4', author: 'B', text: 'Por cómo cuidas a todos los que quieres, sin pedir nada a cambio.' },
];

export const achievements = [
  { id: 'a1', title: 'Primer mes', description: '30 días juntos', icon: '🌱', unlocked: true },
  { id: 'a2', title: '100 días', description: 'Un siglo de momentos', icon: '💯', unlocked: true },
  { id: 'a3', title: 'Primer viaje', description: 'La primera aventura juntos', icon: '🧳', unlocked: true },
  { id: 'a4', title: '100 fotos', description: 'Cien recuerdos capturados', icon: '📸', unlocked: true },
  { id: 'a5', title: 'Primer aniversario', description: 'Un año de historia', icon: '🎂', unlocked: true },
  { id: 'a6', title: '50 citas', description: 'Medio centenar de planes juntos', icon: '🍷', unlocked: false, progress: 0.68 },
  { id: 'a7', title: '1000 días', description: 'Mil días de historia compartida', icon: '🏆', unlocked: false, progress: 0.81 },
];

export const stats = {
  daysTogether: 0,
  datesCompleted: 62,
  restaurantsVisited: 18,
  trips: 5,
  photos: 1240,
  videos: 86,
  letters: letters.length,
  moviesWatched: 74,
  songsShared: songs.length,
};
