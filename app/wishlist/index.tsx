import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { ChipSelector } from '../../src/components/ChipSelector';
import { Fab } from '../../src/components/Fab';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const categoryIcon: Record<string, keyof typeof Ionicons.glyphMap> = {
  Regalos: 'gift-outline',
  Restaurantes: 'restaurant-outline',
  Películas: 'film-outline',
  Libros: 'book-outline',
  Flores: 'flower-outline',
  Tecnología: 'phone-portrait-outline',
  Ropa: 'shirt-outline',
};

export default function WishlistScreen() {
  const { colors } = useTheme();
  const { data } = useData();
  const couple = data.coupleInfo;
  const [who, setWho] = useState<'A' | 'B'>('A');

  const filtered = useMemo(() => data.wishlist.filter((w) => w.owner === who), [data.wishlist, who]);

  return (
    <Screen edges={['top']}>
      <BackHeader title="Wishlist" />

      <View style={{ marginBottom: spacing.lg }}>
        <ChipSelector
          value={who}
          onChange={setWho}
          options={[
            { value: 'A', label: `Lista de ${couple.nameA}` },
            { value: 'B', label: `Lista de ${couple.nameB}` },
          ]}
        />
      </View>

      <View style={{ gap: spacing.sm }}>
        {filtered.length === 0 ? (
          <Text style={[type.body, { color: colors.textSecondary }]}>Sin deseos guardados todavía.</Text>
        ) : (
          filtered.map((item, idx) => (
            <Animated.View key={item.id} entering={FadeInDown.duration(400).delay(idx * 50)}>
              <Card>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <View
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      backgroundColor: colors.accentSoft,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name={categoryIcon[item.category] ?? 'gift-outline'} size={18} color={colors.accentDeep} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[type.bodyMedium, { color: colors.textPrimary }]}>{item.title}</Text>
                    <Text style={[type.caption, { color: colors.textTertiary }]}>{item.category}</Text>
                  </View>
                </View>
              </Card>
            </Animated.View>
          ))
        )}
      </View>

      <Fab onPress={() => router.push('/wishlist/new' as any)} />
    </Screen>
  );
}
