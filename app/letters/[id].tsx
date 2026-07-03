import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { letterCategoryMeta } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { fontFamily, type } from '../../src/theme/typography';
import { daysUntil, formatDate } from '../../src/utils/dateUtils';

export default function LetterDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { data } = useData();
  const couple = data.coupleInfo;
  const letter = data.letters.find((l) => l.id === id);

  if (!letter) {
    return (
      <Screen edges={['top']}>
        <BackHeader title="Carta" />
        <Text style={[type.body, { color: colors.textSecondary }]}>No encontramos esta carta.</Text>
      </Screen>
    );
  }

  const locked = daysUntil(letter.unlockDate) > 0;
  const meta = letterCategoryMeta[letter.category];

  return (
    <Screen edges={['top']}>
      <BackHeader title={meta.label} />

      {locked ? (
        <Card>
          <Text style={{ fontSize: 36, marginBottom: spacing.sm }}>🔒</Text>
          <Text style={[type.h3, { color: colors.textPrimary }]}>Aún no es momento</Text>
          <Text style={[type.body, { color: colors.textSecondary, marginTop: 4 }]}>
            Esta carta se desbloquea el {formatDate(letter.unlockDate, { day: 'numeric', month: 'long', year: 'numeric' })}.
          </Text>
        </Card>
      ) : (
        <Animated.View entering={FadeIn.duration(600)}>
          <Card>
            <Text style={{ fontSize: 32, marginBottom: spacing.sm }}>{meta.icon}</Text>
            <Text style={[type.h2, { color: colors.textPrimary, marginBottom: spacing.xs }]}>
              {letter.title}
            </Text>
            <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
              De {letter.from === 'A' ? couple.nameA : couple.nameB} · {formatDate(letter.unlockDate, { day: 'numeric', month: 'long', year: 'numeric' })}
            </Text>
            <Text style={{ fontFamily: fontFamily.displayItalic, fontSize: 18, lineHeight: 28, color: colors.textPrimary }}>
              {letter.body || 'Esta carta aún no tiene contenido.'}
            </Text>
          </Card>
        </Animated.View>
      )}
    </Screen>
  );
}
