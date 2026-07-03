import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Chip } from '../../src/components/Chip';
import { Fab } from '../../src/components/Fab';
import { Screen } from '../../src/components/Screen';
import { StarRating } from '../../src/components/StarRating';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { formatDate } from '../../src/utils/dateUtils';

const categoryIcon: Record<string, keyof typeof Ionicons.glyphMap> = {
  Restaurante: 'restaurant-outline',
  Cafetería: 'cafe-outline',
  Viaje: 'airplane-outline',
  Parque: 'leaf-outline',
  Museo: 'color-palette-outline',
};

export default function PlacesScreen() {
  const { colors } = useTheme();
  const { data } = useData();

  return (
    <Screen edges={['top']}>
      <BackHeader title="Lugares visitados" />

      <View style={{ gap: spacing.md }}>
        {data.places.map((place, idx) => (
          <Animated.View key={place.id} entering={FadeInDown.duration(400).delay(idx * 50)}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: colors.accentSoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name={categoryIcon[place.category] ?? 'location-outline'} size={19} color={colors.accentDeep} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.h3, { color: colors.textPrimary }]}>{place.name}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: 2 }}>
                    <Chip label={place.category} />
                    <Text style={[type.caption, { color: colors.textTertiary }]}>{formatDate(place.date)}</Text>
                  </View>
                  <StarRating rating={place.rating} />
                  <Text style={[type.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
                    {place.comment}
                  </Text>
                </View>
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>

      <Fab onPress={() => router.push('/places/new' as any)} />
    </Screen>
  );
}
