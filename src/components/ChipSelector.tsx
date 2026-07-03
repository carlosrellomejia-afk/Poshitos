import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';
import { fontFamily } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';

export function ChipSelector<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const { colors } = useTheme();

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <AnimatedPressable key={opt.value} onPress={() => onChange(opt.value)}>
            <View
              style={{
                paddingVertical: 8,
                paddingHorizontal: spacing.sm + 2,
                borderRadius: radius.pill,
                backgroundColor: selected ? colors.accent : colors.surfaceAlt,
              }}
            >
              <Text
                style={{
                  fontFamily: fontFamily.medium,
                  fontSize: 13,
                  color: selected ? colors.onAccent : colors.textSecondary,
                }}
              >
                {opt.label}
              </Text>
            </View>
          </AnimatedPressable>
        );
      })}
    </View>
  );
}
