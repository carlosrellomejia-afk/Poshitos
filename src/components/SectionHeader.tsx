import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { spacing } from '../theme/spacing';
import { type } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';

type Props = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  subtitle?: string;
};

export function SectionHeader({ title, actionLabel, onAction, subtitle }: Props) {
  const { colors } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
      }}
    >
      <View>
        <Text style={[type.h2, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle ? (
          <Text style={[type.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actionLabel ? (
        <AnimatedPressable onPress={onAction}>
          <Text style={[type.caption, { color: colors.accent }]}>{actionLabel}</Text>
        </AnimatedPressable>
      ) : null}
    </View>
  );
}
