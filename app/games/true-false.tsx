import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { trueFalseQuestions } from '../../src/data/trueFalseQuestions';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function TrueFalseGame() {
  const { colors } = useTheme();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const question = trueFalseQuestions[index];

  const answer = (value: boolean) => {
    if (answered !== null) return;
    setAnswered(value);
    if (value === question.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 < trueFalseQuestions.length) {
      setIndex(index + 1);
      setAnswered(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setAnswered(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <Screen edges={['top']}>
        <BackHeader title="Verdadero o falso" />
        <Animated.View entering={ZoomIn.duration(400)}>
          <Card variant="accent" style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 40 }}>🎯</Text>
            <Text style={[type.h2, { color: colors.accentDeep, marginTop: 4 }]}>
              {score} / {trueFalseQuestions.length}
            </Text>
          </Card>
        </Animated.View>
        <View style={{ marginTop: spacing.lg }}>
          <Button label="Jugar de nuevo" onPress={restart} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['top']}>
      <BackHeader title="Verdadero o falso" />
      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
        {index + 1} de {trueFalseQuestions.length}
      </Text>

      <Animated.View key={question.id} entering={FadeInDown.duration(350)}>
        <Card style={{ marginBottom: spacing.lg }}>
          <Text style={[type.h3, { color: colors.textPrimary }]}>{question.statement}</Text>
        </Card>

        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg }}>
          <AnimatedPressable onPress={() => answer(true)} style={{ flex: 1 }} disabled={answered !== null}>
            <View
              style={{
                backgroundColor: answered !== null && question.answer === true ? colors.success + '33' : colors.surfaceAlt,
                borderRadius: 16,
                paddingVertical: spacing.md,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontFamily: 'Manrope_700Bold', color: colors.textPrimary }}>Verdadero</Text>
            </View>
          </AnimatedPressable>
          <AnimatedPressable onPress={() => answer(false)} style={{ flex: 1 }} disabled={answered !== null}>
            <View
              style={{
                backgroundColor: answered !== null && question.answer === false ? colors.success + '33' : colors.surfaceAlt,
                borderRadius: 16,
                paddingVertical: spacing.md,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontFamily: 'Manrope_700Bold', color: colors.textPrimary }}>Falso</Text>
            </View>
          </AnimatedPressable>
        </View>

        {answered !== null ? (
          <Animated.View entering={FadeInDown.duration(300)}>
            <Text style={[type.body, { color: colors.textSecondary, marginBottom: spacing.md }]}>
              {question.explanation}
            </Text>
            <Button label={index + 1 < trueFalseQuestions.length ? 'Siguiente' : 'Ver resultado'} onPress={next} />
          </Animated.View>
        ) : null}
      </Animated.View>
    </Screen>
  );
}
