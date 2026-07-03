import { Ionicons } from '@expo/vector-icons';
import { CalendarEventType } from './mockData';

export const eventTypeMeta: Record<
  CalendarEventType,
  { label: string; icon: keyof typeof Ionicons.glyphMap; color: string }
> = {
  anniversary: { label: 'Aniversario', icon: 'heart', color: '#E14B4B' },
  birthday: { label: 'Cumpleaños', icon: 'balloon', color: '#D9A56B' },
  date: { label: 'Cita', icon: 'wine', color: '#B57BB0' },
  trip: { label: 'Viaje', icon: 'airplane', color: '#5B9BB8' },
  reminder: { label: 'Recordatorio', icon: 'notifications', color: '#8B7B9E' },
  other: { label: 'Evento', icon: 'star', color: '#8FAF8A' },
};
