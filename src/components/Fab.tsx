import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { radius } from '../theme/spacing';
import { AnimatedPressable } from './AnimatedPressable';

export function Fab({
  onPress,
  icon = 'add',
  withTabBar = false,
}: {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  withTabBar?: boolean;
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ position: 'absolute', right: 20, bottom: withTabBar ? 100 : insets.bottom + 20 }}>
      <AnimatedPressable onPress={onPress} scaleTo={0.92}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: radius.pill,
            backgroundColor: colors.accent,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: colors.accent,
            shadowOpacity: 0.4,
            shadowRadius: 14,
            shadowOffset: { width: 0, height: 8 },
            elevation: 6,
          }}
        >
          <Ionicons name={icon} size={26} color={colors.onAccent} />
        </View>
      </AnimatedPressable>
    </View>
  );
}
