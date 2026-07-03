import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { fontFamily } from '../theme/typography';
import { radius, spacing } from '../theme/spacing';
import { AnimatedPressable } from './AnimatedPressable';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  size?: 'md' | 'lg';
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  disabled,
  size = 'md',
}: Props) {
  const { colors } = useTheme();

  const bg =
    variant === 'primary' ? colors.accent : variant === 'secondary' ? colors.surfaceAlt : 'transparent';
  const textColor = variant === 'primary' ? colors.onAccent : colors.textPrimary;

  return (
    <AnimatedPressable onPress={disabled ? undefined : onPress} scaleTo={0.97}>
      <View
        style={[
          {
            backgroundColor: bg,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: spacing.xs,
            paddingVertical: size === 'lg' ? spacing.md : spacing.sm,
            paddingHorizontal: spacing.lg,
            borderRadius: radius.pill,
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
      >
        {icon ? <Ionicons name={icon} size={size === 'lg' ? 19 : 17} color={textColor} /> : null}
        <Text
          style={{
            color: textColor,
            fontFamily: fontFamily.semibold,
            fontSize: size === 'lg' ? 16 : 15,
          }}
        >
          {label}
        </Text>
      </View>
    </AnimatedPressable>
  );
}
