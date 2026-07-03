import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Chip } from '../../src/components/Chip';
import { Fab } from '../../src/components/Fab';
import { ProgressBar } from '../../src/components/ProgressBar';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const priorityMeta = {
  high: { label: 'Alta prioridad', tone: 'accent' as const },
  medium: { label: 'Prioridad media', tone: 'warning' as const },
  low: { label: 'Prioridad baja', tone: 'default' as const },
};

const statusMeta = {
  planned: 'Planeado',
  'in-progress': 'En progreso',
  done: 'Cumplido',
};

export default function BucketListScreen() {
  const { colors } = useTheme();
  const { data, updateBucketItem } = useData();

  const bump = (id: string, progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    updateBucketItem(id, {
      progress: clamped,
      status: clamped >= 1 ? 'done' : clamped > 0 ? 'in-progress' : 'planned',
    });
  };

  return (
    <Screen edges={['top']}>
      <BackHeader title="Bucket List" />

      <View style={{ gap: spacing.md }}>
        {data.bucketList.map((item, idx) => (
          <Animated.View key={item.id} entering={FadeInDown.duration(400).delay(idx * 50)}>
            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Text style={[type.h3, { color: colors.textPrimary, flex: 1, marginRight: spacing.sm }]}>
                  {item.status === 'done' ? '✅ ' : ''}
                  {item.title}
                </Text>
                <Chip label={priorityMeta[item.priority].label} tone={priorityMeta[item.priority].tone} />
              </View>
              <Text style={[type.caption, { color: colors.textSecondary, marginTop: 4, marginBottom: spacing.sm }]}>
                {statusMeta[item.status]} · {Math.round(item.progress * 100)}%
              </Text>
              <ProgressBar progress={item.progress} />
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.md, marginTop: spacing.sm }}>
                <AnimatedPressable onPress={() => bump(item.id, item.progress - 0.25)} hitSlop={8}>
                  <Ionicons name="remove-circle-outline" size={22} color={colors.textTertiary} />
                </AnimatedPressable>
                <AnimatedPressable onPress={() => bump(item.id, item.progress + 0.25)} hitSlop={8}>
                  <Ionicons name="add-circle-outline" size={22} color={colors.accent} />
                </AnimatedPressable>
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>

      <Fab onPress={() => router.push('/bucket-list/new' as any)} />
    </Screen>
  );
}
