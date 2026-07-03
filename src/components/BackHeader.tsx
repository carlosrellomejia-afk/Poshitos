import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { spacing } from '../theme/spacing';
import { type } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';

export function BackHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: spacing.md,
        marginBottom: spacing.lg,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        <AnimatedPressable onPress={() => router.back()} hitSlop={8} style={{ marginRight: spacing.sm }}>
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </AnimatedPressable>
        <Text style={[type.h2, { color: colors.textPrimary }]} numberOfLines={1}>
          {title}
        </Text>
      </View>
      {action}
    </View>
  );
}
