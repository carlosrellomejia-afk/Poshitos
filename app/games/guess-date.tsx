import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function GuessDateGame() {
  const { colors } = useTheme();
  const { data } = useData();

  const rounds = useMemo(() => {
    return data.timelineEvents.map((e) => {
      const correctYear = e.date.getFullYear();
      const decoys = new Set<number>();
      while (decoys.size < 3) {
        const offset = Math.floor(Math.random() * 5) - 2;
        const candidate = correctYear + offset;
        if (candidate !== correctYear) decoys.add(candidate);
      }
      return {
        id: e.id,
        title: e.title,
        emoji: e.emoji,
        correctYear,
        options: shuffle([correctYear, ...Array.from(decoys)]),
      };
    });
  }, [data.timelineEvents]);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  if (rounds.length < 2) {
    return (
      <Screen edges={['top']}>
        <BackHeader title="Adivina la fecha" />
        <Text style={[type.body, { color: colors.textSecondary }]}>
          Agreguen al menos dos momentos en el Timeline para poder jugar.
        </Text>
      </Screen>
    );
  }

  const round = rounds[index];

  const answer = (year: number) => {
    if (selected !== null) return;
    setSelected(year);
    if (year === round.correctYear) setScore((s) => s + 1);
    setTimeout(() => {
      if (index + 1 < rounds.length) {
        setIndex(index + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 700);
  };

  if (finished) {
    return (
      <Screen edges={['top']}>
        <BackHeader title="Adivina la fecha" />
        <Animated.View entering={ZoomIn.duration(400)}>
          <Card variant="accent" style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 40 }}>📅</Text>
            <Text style={[type.h2, { color: colors.accentDeep, marginTop: 4 }]}>
              {score} / {rounds.length}
            </Text>
          </Card>
        </Animated.View>
        <View style={{ marginTop: spacing.lg }}>
          <Button
            label="Jugar de nuevo"
            onPress={() => {
              setIndex(0);
              setScore(0);
              setSelected(null);
              setFinished(false);
            }}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['top']}>
      <BackHeader title="Adivina la fecha" />
      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
        {index + 1} de {rounds.length}
      </Text>

      <Animated.View key={round.id} entering={FadeInDown.duration(350)}>
        <Card style={{ marginBottom: spacing.lg, alignItems: 'center' }}>
          <Text style={{ fontSize: 36, marginBottom: spacing.xs }}>{round.emoji}</Text>
          <Text style={[type.h3, { color: colors.textPrimary, textAlign: 'center' }]}>{round.title}</Text>
          <Text style={[type.caption, { color: colors.textSecondary, marginTop: 4 }]}>¿En qué año ocurrió?</Text>
        </Card>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {round.options.map((year) => {
            const isCorrect = selected !== null && year === round.correctYear;
            const isWrongSelected = selected === year && year !== round.correctYear;
            return (
              <AnimatedPressable key={year} onPress={() => answer(year)} style={{ width: '47%' }} disabled={selected !== null}>
                <View
                  style={{
                    paddingVertical: spacing.md,
                    borderRadius: 16,
                    alignItems: 'center',
                    backgroundColor: isCorrect ? colors.success + '33' : isWrongSelected ? colors.accent + '33' : colors.surfaceAlt,
                  }}
                >
                  <Text style={{ fontFamily: 'Manrope_700Bold', fontSize: 17, color: colors.textPrimary }}>{year}</Text>
                </View>
              </AnimatedPressable>
            );
          })}
        </View>
      </Animated.View>
    </Screen>
  );
}
