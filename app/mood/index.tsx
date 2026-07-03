import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { ProgressBar } from '../../src/components/ProgressBar';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { MoodKey, moodMeta } from '../../src/data/mockData';
import { moodColors } from '../../src/theme/colors';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { fontFamily, type } from '../../src/theme/typography';

const MOOD_KEYS: MoodKey[] = ['amazing', 'happy', 'okay', 'low', 'hard'];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function last30Days() {
  const days: string[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export default function MoodScreen() {
  const { colors } = useTheme();
  const { data, setMood } = useData();
  const couple = data.coupleInfo;
  const key = todayKey();
  const todays = data.moodLog[key] ?? {};

  const days = useMemo(() => last30Days(), []);

  const counts = useMemo(() => {
    const c: Record<MoodKey, number> = { amazing: 0, happy: 0, okay: 0, low: 0, hard: 0 };
    Object.values(data.moodLog).forEach((entry) => {
      (['A', 'B'] as const).forEach((who) => {
        const m = entry[who];
        if (m) c[m] += 1;
      });
    });
    return c;
  }, [data.moodLog]);

  const total = Math.max(1, Object.values(counts).reduce((a, b) => a + b, 0));

  const Selector = ({ who, label }: { who: 'A' | 'B'; label: string }) => (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        {label}
      </Text>
      <View style={{ flexDirection: 'row', gap: spacing.xs }}>
        {MOOD_KEYS.map((m) => {
          const selected = todays[who] === m;
          return (
            <AnimatedPressable key={m} onPress={() => setMood(key, who, m)}>
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: selected ? colors.accentSoft : colors.surfaceAlt,
                  borderWidth: selected ? 1.5 : 0,
                  borderColor: colors.accent,
                }}
              >
                <Text style={{ fontSize: 21 }}>{moodMeta[m].emoji}</Text>
              </View>
            </AnimatedPressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <Screen edges={['top']}>
      <BackHeader title="Estado de ánimo" />

      <Animated.View entering={FadeInDown.duration(400)}>
        <Card style={{ marginBottom: spacing.lg }}>
          <SectionHeader title="¿Cómo se sienten hoy?" />
          <Selector who="A" label={couple.nameA} />
          <Selector who="B" label={couple.nameB} />
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(400).delay(80)}>
        <Card style={{ marginBottom: spacing.lg }}>
          <SectionHeader title="Últimos 30 días" />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
            {days.map((d) => {
              const entry = data.moodLog[d];
              const mood = entry?.A ?? entry?.B;
              return (
                <View
                  key={d}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 5,
                    backgroundColor: mood ? moodColors[mood] : colors.surfaceAlt,
                  }}
                />
              );
            })}
          </View>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(400).delay(140)}>
        <Card>
          <SectionHeader title="Estadísticas del mes" />
          <View style={{ gap: spacing.sm }}>
            {MOOD_KEYS.map((m) => (
              <View key={m}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ fontFamily: fontFamily.medium, fontSize: 13, color: colors.textPrimary }}>
                    {moodMeta[m].emoji} {moodMeta[m].label}
                  </Text>
                  <Text style={{ fontFamily: fontFamily.medium, fontSize: 13, color: colors.textSecondary }}>
                    {counts[m]}
                  </Text>
                </View>
                <ProgressBar progress={counts[m] / total} color={moodColors[m]} />
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>
    </Screen>
  );
}
