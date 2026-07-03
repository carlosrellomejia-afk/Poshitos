import React, { useState } from 'react';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { ChipSelector } from '../../src/components/ChipSelector';
import { ModalHeader } from '../../src/components/ModalHeader';
import { Screen } from '../../src/components/Screen';
import { TextField } from '../../src/components/TextField';
import { WishlistCategory } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const categories: WishlistCategory[] = ['Regalos', 'Restaurantes', 'Películas', 'Libros', 'Flores', 'Tecnología', 'Ropa'];

export default function NewWishlistItem() {
  const { colors } = useTheme();
  const { data, addWishlistItem } = useData();
  const couple = data.coupleInfo;
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WishlistCategory>('Regalos');
  const [owner, setOwner] = useState<'A' | 'B'>('A');

  const save = () => {
    if (!title.trim()) return;
    addWishlistItem({ title: title.trim(), category, owner });
    router.back();
  };

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Nuevo deseo" onSave={save} saveDisabled={!title.trim()} />

      <TextField label="¿Qué deseas?" placeholder="Ej. Cámara instantánea" value={title} onChangeText={setTitle} />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Categoría</Text>
      <View style={{ marginBottom: spacing.md }}>
        <ChipSelector value={category} onChange={setCategory} options={categories.map((c) => ({ value: c, label: c }))} />
      </View>

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Lista de</Text>
      <ChipSelector
        value={owner}
        onChange={setOwner}
        options={[
          { value: 'A', label: couple.nameA },
          { value: 'B', label: couple.nameB },
        ]}
      />
    </Screen>
  );
}
