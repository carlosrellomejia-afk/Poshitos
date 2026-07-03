import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { spacing } from '../theme/spacing';
import { type } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';

export function ModalHeader({
  title,
  onSave,
  saveLabel = 'Guardar',
  saveDisabled,
}: {
  title: string;
  onSave?: () => void;
  saveLabel?: string;
  saveDisabled?: boolean;
}) {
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
      <AnimatedPressable onPress={() => router.back()} hitSlop={8}>
        <Ionicons name="close" size={26} color={colors.textPrimary} />
      </AnimatedPressable>
      <Text style={[type.h3, { color: colors.textPrimary }]}>{title}</Text>
      {onSave ? (
        <AnimatedPressable onPress={saveDisabled ? undefined : onSave} hitSlop={8}>
          <Text
            style={{
              color: saveDisabled ? colors.textTertiary : colors.accent,
              fontFamily: 'Manrope_700Bold',
              fontSize: 15,
            }}
          >
            {saveLabel}
          </Text>
        </AnimatedPressable>
      ) : (
        <View style={{ width: 26 }} />
      )}
    </View>
  );
}
