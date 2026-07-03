import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';
import { fontFamily } from '../theme/typography';

type Props = {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  tone?: 'default' | 'accent' | 'success' | 'warning';
};

export function Chip({ label, icon, tone = 'default' }: Props) {
  const { colors } = useTheme();

  const toneColors: Record<string, { bg: string; fg: string }> = {
    default: { bg: colors.surfaceAlt, fg: colors.textSecondary },
    accent: { bg: colors.accentSoft, fg: colors.accentDeep },
    success: { bg: colors.success + '22', fg: colors.success },
    warning: { bg: colors.warning + '22', fg: colors.warning },
  };
  const c = toneColors[tone];

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: c.bg,
        borderRadius: radius.pill,
        paddingVertical: 6,
        paddingHorizontal: spacing.sm,
        alignSelf: 'flex-start',
      }}
    >
      {icon ? <Ionicons name={icon} size={12} color={c.fg} /> : null}
      <Text style={{ color: c.fg, fontFamily: fontFamily.semibold, fontSize: 12 }}>{label}</Text>
    </View>
  );
}
