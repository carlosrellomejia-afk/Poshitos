import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Fab } from '../../src/components/Fab';
import { Screen } from '../../src/components/Screen';
import { letterCategoryMeta } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { daysUntil, formatDate } from '../../src/utils/dateUtils';

export default function LettersScreen() {
  const { colors } = useTheme();
  const { data } = useData();
  const couple = data.coupleInfo;

  const sorted = useMemo(
    () => [...data.letters].sort((a, b) => a.unlockDate.getTime() - b.unlockDate.getTime()),
    [data.letters]
  );

  return (
    <Screen edges={['top']}>
      <BackHeader title="Cartas" />

      <View style={{ gap: spacing.md }}>
        {sorted.map((letter, idx) => {
          const meta = letterCategoryMeta[letter.category];
          const remaining = daysUntil(letter.unlockDate);
          const locked = remaining > 0;

          return (
            <Animated.View key={letter.id} entering={FadeInDown.duration(400).delay(idx * 60)}>
              <AnimatedPressable
                onPress={() => !locked && router.push(`/letters/${letter.id}` as any)}
                disabled={locked}
              >
                <Card variant={locked ? 'alt' : 'surface'}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <View
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 16,
                        backgroundColor: locked ? colors.surface : colors.accentSoft,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 20 }}>{locked ? '🔒' : meta.icon}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[type.h3, { color: colors.textPrimary }]}>{letter.title}</Text>
                      <Text style={[type.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                        {meta.label} · de {letter.from === 'A' ? couple.nameA : couple.nameB}
                      </Text>
                      <Text style={[type.caption, { color: locked ? colors.accent : colors.textTertiary, marginTop: 2 }]}>
                        {locked
                          ? `Se desbloquea en ${remaining} día${remaining === 1 ? '' : 's'} · ${formatDate(letter.unlockDate)}`
                          : `Desbloqueada el ${formatDate(letter.unlockDate)}`}
                      </Text>
                    </View>
                    {!locked ? <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} /> : null}
                  </View>
                </Card>
              </AnimatedPressable>
            </Animated.View>
          );
        })}
      </View>

      <Fab onPress={() => router.push('/letters/new' as any)} />
    </Screen>
  );
}
