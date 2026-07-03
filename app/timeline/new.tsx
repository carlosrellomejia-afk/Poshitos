import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { DateField } from '../../src/components/DateField';
import { ModalHeader } from '../../src/components/ModalHeader';
import { PhotoPicker } from '../../src/components/PhotoPicker';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';

const EMOJIS = ['❤️', '💬', '☕️', '💋', '🏔️', '🎉', '✈️', '🎂', '🥂', '📸', '🎁', '🌅'];

export default function NewTimelineEvent() {
  const { colors } = useTheme();
  const { addTimelineEvent } = useData();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date());
  const [location, setLocation] = useState('');
  const [emoji, setEmoji] = useState('❤️');
  const [photo, setPhoto] = useState<string | undefined>();

  const save = () => {
    if (!title.trim()) return;
    addTimelineEvent({
      title: title.trim(),
      description: description.trim(),
      date,
      location: location.trim() || undefined,
      emoji,
      photo,
    });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nuevo momento" onSave={save} saveDisabled={!title.trim()} />

      <PhotoPicker uri={photo} onChange={setPhoto} label="Agregar foto del momento" />

      <TextField label="Título" placeholder="Ej. Primer viaje juntos" value={title} onChangeText={setTitle} />
      <DateField label="Fecha" value={date} onChange={setDate} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        Emoji
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginBottom: spacing.md }}>
        {EMOJIS.map((e) => (
          <AnimatedPressable key={e} onPress={() => setEmoji(e)}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: emoji === e ? colors.accentSoft : colors.surfaceAlt,
                borderWidth: emoji === e ? 1.5 : 0,
                borderColor: colors.accent,
              }}
            >
              <Text style={{ fontSize: 18 }}>{e}</Text>
            </View>
          </AnimatedPressable>
        ))}
      </View>

      <TextField
        label="Descripción"
        placeholder="Cuenta cómo fue este momento..."
        value={description}
        onChangeText={setDescription}
        multiline
        style={{ minHeight: 90, textAlignVertical: 'top' }}
      />

      <TextField label="Ubicación (opcional)" placeholder="Ej. Café Luna" value={location} onChangeText={setLocation} />
    </Screen>
  );
}
