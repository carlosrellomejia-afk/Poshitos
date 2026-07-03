import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { ChipSelector } from '../../src/components/ChipSelector';
import { ModalHeader } from '../../src/components/ModalHeader';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { BucketListItem } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function NewBucketItem() {
  const { colors } = useTheme();
  const { addBucketItem } = useData();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<BucketListItem['priority']>('medium');

  const save = () => {
    if (!title.trim()) return;
    addBucketItem({ title: title.trim(), priority, status: 'planned', progress: 0 });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nuevo sueño" onSave={save} saveDisabled={!title.trim()} />

      <TextField label="¿Qué quieren lograr?" placeholder="Ej. Ver la aurora boreal" value={title} onChangeText={setTitle} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        Prioridad
      </Text>
      <ChipSelector
        value={priority}
        onChange={setPriority}
        options={[
          { value: 'high', label: 'Alta' },
          { value: 'medium', label: 'Media' },
          { value: 'low', label: 'Baja' },
        ]}
      />
    </Screen>
  );
}
