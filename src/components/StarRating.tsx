import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { AnimatedPressable } from './AnimatedPressable';

export function StarRating({
  rating,
  onChange,
  size = 16,
}: {
  rating: number;
  onChange?: (r: number) => void;
  size?: number;
}) {
  const { colors } = useTheme();
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {stars.map((s) => {
        const filled = rating >= s;
        const half = !filled && rating >= s - 0.5;
        const icon = filled ? 'star' : half ? 'star-half' : 'star-outline';
        const content = <Ionicons name={icon as any} size={size} color={colors.warning} />;
        return onChange ? (
          <AnimatedPressable key={s} onPress={() => onChange(s)} hitSlop={4}>
            {content}
          </AnimatedPressable>
        ) : (
          <View key={s}>{content}</View>
        );
      })}
    </View>
  );
}
