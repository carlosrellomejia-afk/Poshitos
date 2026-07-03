import React from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { ProgressBar } from '../../src/components/ProgressBar';
import { Screen } from '../../src/components/Screen';
import { achievements } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function AchievementsScreen() {
  const { colors } = useTheme();
  const { data } = useData();

  const unlockedCount = data.achievementsUnlocked.length;

  return (
    <Screen edges={['top']}>
      <BackHeader title="Logros" />

      <Text style={[type.body, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
        {unlockedCount} de {achievements.length} insignias desbloqueadas
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, rowGap: spacing.sm }}>
        {achievements.map((a, idx) => {
          const unlocked = data.achievementsUnlocked.includes(a.id);
          return (
            <Animated.View key={a.id} entering={FadeInDown.duration(350).delay(idx * 50)} style={{ width: '47%' }}>
              <Card style={{ opacity: unlocked ? 1 : 0.6, alignItems: 'center' }}>
                <Text style={{ fontSize: 34, marginBottom: spacing.xs }}>{a.icon}</Text>
                <Text style={[type.bodyMedium, { color: colors.textPrimary, textAlign: 'center' }]}>{a.title}</Text>
                <Text style={[type.caption, { color: colors.textTertiary, textAlign: 'center', marginTop: 2 }]}>
                  {a.description}
                </Text>
                {!unlocked && a.progress ? (
                  <View style={{ width: '100%', marginTop: spacing.sm }}>
                    <ProgressBar progress={a.progress} height={6} />
                  </View>
                ) : null}
              </Card>
            </Animated.View>
          );
        })}
      </View>
    </Screen>
  );
}
