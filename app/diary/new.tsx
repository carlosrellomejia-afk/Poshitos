import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { ModalHeader } from '../../src/components/ModalHeader';
import { PhotoPicker } from '../../src/components/PhotoPicker';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { MoodKey, moodMeta } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';

export default function NewDiaryEntry() {
  const { colors } = useTheme();
  const { addJournalEntry } = useData();
  const [text, setText] = useState('');
  const [mood, setMood] = useState<MoodKey>('happy');
  const [weather, setWeather] = useState('');
  const [location, setLocation] = useState('');
  const [photo, setPhoto] = useState<string | undefined>();

  const save = () => {
    if (!text.trim()) return;
    addJournalEntry({
      author: 'A',
      date: new Date(),
      text: text.trim(),
      mood,
      weather: weather.trim() || undefined,
      location: location.trim() || undefined,
      photo,
    });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nueva entrada" onSave={save} saveDisabled={!text.trim()} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        ¿Cómo te sientes hoy?
      </Text>
      <View style={{ flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.md }}>
        {(Object.keys(moodMeta) as MoodKey[]).map((key) => (
          <AnimatedPressable key={key} onPress={() => setMood(key)}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: mood === key ? colors.accentSoft : colors.surfaceAlt,
                borderWidth: mood === key ? 1.5 : 0,
                borderColor: colors.accent,
              }}
            >
              <Text style={{ fontSize: 20 }}>{moodMeta[key].emoji}</Text>
            </View>
          </AnimatedPressable>
        ))}
      </View>

      <PhotoPicker uri={photo} onChange={setPhoto} />

      <TextField
        label="¿Qué pasó hoy?"
        placeholder="Escribe sobre su día..."
        value={text}
        onChangeText={setText}
        multiline
        style={{ minHeight: 110, textAlignVertical: 'top' }}
      />

      <TextField label="Clima (opcional)" placeholder="Ej. Soleado" value={weather} onChangeText={setWeather} />
      <TextField label="Ubicación (opcional)" placeholder="Ej. Casa" value={location} onChangeText={setLocation} />
    </Screen>
  );
}
