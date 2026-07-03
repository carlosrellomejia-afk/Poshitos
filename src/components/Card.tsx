import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  variant?: 'surface' | 'alt' | 'accent';
};

export function Card({ children, style, padding = spacing.lg, variant = 'surface' }: Props) {
  const { colors, scheme } = useTheme();

  const backgroundColor =
    variant === 'accent' ? colors.accentSoft : variant === 'alt' ? colors.surfaceAlt : colors.surface;

  return (
    <View
      style={[
        {
          backgroundColor,
          borderRadius: radius.lg,
          padding,
          borderWidth: scheme === 'dark' ? 1 : 0,
          borderColor: colors.border,
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: scheme === 'dark' ? 0 : 1,
          shadowRadius: 20,
          elevation: scheme === 'dark' ? 0 : 2,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
