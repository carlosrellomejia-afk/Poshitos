import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { Feature } from '../data/features';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';
import { fontFamily } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';
import { IconCircle } from './IconCircle';

export function QuickAccessGrid({ items }: { items: Feature[] }) {
  const { colors } = useTheme();

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {items.map((item) => (
        <AnimatedPressable
          key={item.id}
          onPress={() => router.push(item.route as any)}
          style={{ width: '31%' }}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: radius.md,
              paddingVertical: spacing.md,
              alignItems: 'center',
              gap: spacing.xs,
              borderWidth: 1,
              borderColor: colors.borderSoft,
            }}
          >
            <IconCircle name={item.icon} tone="accent" filled={false} size={42} />
            <Text
              style={{
                fontFamily: fontFamily.medium,
                fontSize: 12.5,
                color: colors.textPrimary,
                textAlign: 'center',
              }}
              numberOfLines={2}
            >
              {item.label}
            </Text>
          </View>
        </AnimatedPressable>
      ))}
    </View>
  );
}
