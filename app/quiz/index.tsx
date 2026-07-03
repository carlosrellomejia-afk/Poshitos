import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { ProgressBar } from '../../src/components/ProgressBar';
import { Screen } from '../../src/components/Screen';
import { quizQuestions } from '../../src/data/quizQuestions';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function QuizScreen() {
  const { colors } = useTheme();
  const { data, addQuizScore } = useData();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[index];

  const answer = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    const correct = optionIndex === question.correctIndex;
    const nextScore = correct ? score + 1 : score;
    setScore(nextScore);
    setTimeout(() => {
      if (index + 1 < quizQuestions.length) {
        setIndex(index + 1);
        setSelected(null);
      } else {
        addQuizScore(nextScore, quizQuestions.length);
        setFinished(true);
      }
    }, 550);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <Screen edges={['top']}>
        <BackHeader title="Quiz de pareja" />
        <Animated.View entering={ZoomIn.duration(400)}>
          <Card variant="accent" style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 44, marginBottom: spacing.sm }}>🏆</Text>
            <Text style={[type.h2, { color: colors.accentDeep }]}>
              {score} / {quizQuestions.length}
            </Text>
            <Text style={[type.body, { color: colors.accentDeep, marginTop: 4, textAlign: 'center' }]}>
              {score === quizQuestions.length ? '¡Se conocen perfectamente!' : 'Nada mal, sigan conociéndose cada día.'}
            </Text>
          </Card>
        </Animated.View>
        <View style={{ marginTop: spacing.lg }}>
          <Button label="Repetir quiz" onPress={restart} />
        </View>

        {data.quizScores.length > 0 ? (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={[type.h3, { color: colors.textPrimary, marginBottom: spacing.sm }]}>Historial</Text>
            {data.quizScores.slice(0, 5).map((s) => (
              <Text key={s.id} style={[type.body, { color: colors.textSecondary, marginBottom: 4 }]}>
                {s.score}/{s.total} · {s.date.toLocaleDateString('es-ES')}
              </Text>
            ))}
          </View>
        ) : null}
      </Screen>
    );
  }

  return (
    <Screen edges={['top']}>
      <BackHeader title="Quiz de pareja" />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        Pregunta {index + 1} de {quizQuestions.length}
      </Text>
      <View style={{ marginBottom: spacing.lg }}>
        <ProgressBar progress={(index + (selected !== null ? 1 : 0)) / quizQuestions.length} />
      </View>

      <Animated.View key={question.id} entering={FadeInDown.duration(350)}>
        <Text style={[type.h2, { color: colors.textPrimary, marginBottom: spacing.lg }]}>
          {question.question}
        </Text>

        <View style={{ gap: spacing.sm }}>
          {question.options.map((option, i) => {
            const isSelected = selected === i;
            const isCorrect = i === question.correctIndex;
            const showState = selected !== null;
            const bg = !showState
              ? colors.surfaceAlt
              : isCorrect
                ? colors.success + '33'
                : isSelected
                  ? colors.accent + '33'
                  : colors.surfaceAlt;

            return (
              <AnimatedPressable key={i} onPress={() => answer(i)} disabled={selected !== null}>
                <View style={{ backgroundColor: bg, borderRadius: 16, padding: spacing.md }}>
                  <Text style={{ color: colors.textPrimary, fontFamily: 'Manrope_500Medium', fontSize: 15 }}>
                    {option}
                  </Text>
                </View>
              </AnimatedPressable>
            );
          })}
        </View>
      </Animated.View>
    </Screen>
  );
}
