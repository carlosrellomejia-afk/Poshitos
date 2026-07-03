import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { ChipSelector } from '../../src/components/ChipSelector';
import { ModalHeader } from '../../src/components/ModalHeader';
import { Screen } from '../../src/components/Screen';
import { StarRating } from '../../src/components/StarRating';
import { TextField } from '../../src/components/TextField';
import { Place } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const categories: Place['category'][] = ['Restaurante', 'Cafetería', 'Viaje', 'Parque', 'Museo'];

export default function NewPlace() {
  const { colors } = useTheme();
  const { addPlace } = useData();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Place['category']>('Restaurante');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const save = () => {
    if (!name.trim()) return;
    addPlace({ name: name.trim(), category, rating, comment: comment.trim(), date: new Date() });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nuevo lugar" onSave={save} saveDisabled={!name.trim()} />

      <TextField label="Nombre" placeholder="Ej. Trattoria Bella" value={name} onChangeText={setName} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Categoría</Text>
      <View style={{ marginBottom: spacing.md }}>
        <ChipSelector
          value={category}
          onChange={setCategory}
          options={categories.map((c) => ({ value: c, label: c }))}
        />
      </View>

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Calificación</Text>
      <View style={{ marginBottom: spacing.md }}>
        <StarRating rating={rating} onChange={setRating} size={26} />
      </View>

      <TextField
        label="Comentario"
        placeholder="¿Qué les pareció?"
        value={comment}
        onChangeText={setComment}
        multiline
        style={{ minHeight: 80, textAlignVertical: 'top' }}
      />
    </Screen>
  );
}
