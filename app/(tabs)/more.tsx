import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { features, Feature } from '../../src/data/features';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const GROUP_ORDER: Feature['group'][] = ['Recuerdos', 'Conexión', 'Planes', 'Ti y tu pareja', 'Cuenta'];

export default function MoreScreen() {
  const { colors } = useTheme();

  const grouped = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: features.filter((f) => f.group === group),
    }));
  }, []);

  return (
    <Screen edges={['top']}>
      <View style={{ paddingTop: spacing.md, marginBottom: spacing.lg }}>
        <Text style={[type.caption, { color: colors.textSecondary }]}>Más</Text>
        <Text style={[type.h1, { color: colors.textPrimary, marginTop: 2 }]}>
          Todo lo que pueden explorar
        </Text>
      </View>

      {grouped.map((section, si) => (
        <Animated.View key={section.group} entering={FadeInDown.duration(400).delay(si * 60)} style={{ marginBottom: spacing.lg }}>
          <Text style={[type.caption, { color: colors.textTertiary, marginBottom: spacing.sm, textTransform: 'uppercase', letterSpacing: 0.6 }]}>
            {section.group}
          </Text>
          <Card padding={0}>
            {section.items.map((item, idx) => (
              <AnimatedPressable key={item.id} onPress={() => router.push(item.route as any)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    paddingVertical: spacing.sm + 2,
                    paddingHorizontal: spacing.lg,
                    borderTopWidth: idx === 0 ? 0 : 1,
                    borderTopColor: colors.borderSoft,
                  }}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 11,
                      backgroundColor: colors.accentSoft,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name={item.icon} size={17} color={colors.accentDeep} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[type.bodyMedium, { color: colors.textPrimary }]}>{item.label}</Text>
                    <Text style={[type.caption, { color: colors.textTertiary }]} numberOfLines={1}>
                      {item.description}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
                </View>
              </AnimatedPressable>
            ))}
          </Card>
        </Animated.View>
      ))}
    </Screen>
  );
}
