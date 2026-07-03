import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type Props = {
  name: keyof typeof Ionicons.glyphMap;
  size?: number;
  tone?: 'accent' | 'neutral';
  filled?: boolean;
};

export function IconCircle({ name, size = 44, tone = 'accent', filled = true }: Props) {
  const { colors } = useTheme();
  const bg = tone === 'accent' ? (filled ? colors.accent : colors.accentSoft) : colors.surfaceAlt;
  const fg = tone === 'accent' ? (filled ? colors.onAccent : colors.accentDeep) : colors.textSecondary;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={name} size={size * 0.46} color={fg} />
    </View>
  );
}
