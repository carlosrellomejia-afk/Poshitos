import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { ChipSelector } from '../../src/components/ChipSelector';
import { DateField } from '../../src/components/DateField';
import { ModalHeader } from '../../src/components/ModalHeader';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { LetterCategory, letterCategoryMeta } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function NewLetter() {
  const { colors } = useTheme();
  const { data, addLetter } = useData();
  const couple = data.coupleInfo;
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<LetterCategory>('missing-you');
  const [from, setFrom] = useState<'A' | 'B'>('A');
  const [unlockDate, setUnlockDate] = useState(new Date());
  const [body, setBody] = useState('');

  const save = () => {
    if (!title.trim() || !body.trim()) return;
    addLetter({ title: title.trim(), category, from, unlockDate, body: body.trim() });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nueva carta" onSave={save} saveDisabled={!title.trim() || !body.trim()} />

      <TextField label="Título" placeholder="Ej. Para cuando me extrañes" value={title} onChangeText={setTitle} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        Categoría
      </Text>
      <View style={{ marginBottom: spacing.md }}>
        <ChipSelector
          value={category}
          onChange={setCategory}
          options={Object.entries(letterCategoryMeta).map(([value, meta]) => ({
            value: value as LetterCategory,
            label: meta.label,
          }))}
        />
      </View>

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        Escrita por
      </Text>
      <View style={{ marginBottom: spacing.md }}>
        <ChipSelector
          value={from}
          onChange={setFrom}
          options={[
            { value: 'A', label: couple.nameA },
            { value: 'B', label: couple.nameB },
          ]}
        />
      </View>

      <DateField label="Se desbloquea el" value={unlockDate} onChange={setUnlockDate} />

      <TextField
        label="Carta"
        placeholder="Escribe lo que quieras decir..."
        value={body}
        onChangeText={setBody}
        multiline
        style={{ minHeight: 160, textAlignVertical: 'top' }}
      />
    </Screen>
  );
}
