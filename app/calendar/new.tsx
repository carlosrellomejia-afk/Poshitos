import { router } from 'expo-router';
import React, { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { ChipSelector } from '../../src/components/ChipSelector';
import { DateField } from '../../src/components/DateField';
import { ModalHeader } from '../../src/components/ModalHeader';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { eventTypeMeta } from '../../src/data/eventMeta';
import { CalendarEventType } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function NewCalendarEvent() {
  const { colors } = useTheme();
  const { addCalendarEvent } = useData();
  const [title, setTitle] = useState('');
  const [eventType, setEventType] = useState<CalendarEventType>('date');
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState('');
  const [reminder, setReminder] = useState(true);

  const save = () => {
    if (!title.trim()) return;
    addCalendarEvent({ title: title.trim(), type: eventType, date, notes: notes.trim() || undefined, reminder });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nuevo evento" onSave={save} saveDisabled={!title.trim()} />

      <TextField label="Título" placeholder="Ej. Cena de aniversario" value={title} onChangeText={setTitle} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        Tipo de evento
      </Text>
      <View style={{ marginBottom: spacing.md }}>
        <ChipSelector
          value={eventType}
          onChange={setEventType}
          options={Object.entries(eventTypeMeta).map(([value, meta]) => ({
            value: value as CalendarEventType,
            label: meta.label,
          }))}
        />
      </View>

      <DateField label="Fecha" value={date} onChange={setDate} />

      <TextField
        label="Notas (opcional)"
        placeholder="Detalles adicionales..."
        value={notes}
        onChangeText={setNotes}
        multiline
        style={{ minHeight: 80, textAlignVertical: 'top' }}
      />

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: colors.surfaceAlt,
          borderRadius: 18,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        }}
      >
        <Text style={{ color: colors.textPrimary, fontFamily: 'Manrope_500Medium', fontSize: 15 }}>
          Recordatorio automático
        </Text>
        <Switch
          value={reminder}
          onValueChange={setReminder}
          trackColor={{ false: colors.border, true: colors.accent }}
          thumbColor="#fff"
        />
      </View>
    </Screen>
  );
}
