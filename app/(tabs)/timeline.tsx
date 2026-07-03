import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { Card } from '../../src/components/Card';
import { Fab } from '../../src/components/Fab';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { formatDate } from '../../src/utils/dateUtils';

export default function TimelineScreen() {
  const { colors } = useTheme();
  const { data } = useData();

  const sorted = useMemo(
    () => [...data.timelineEvents].sort((a, b) => a.date.getTime() - b.date.getTime()),
    [data.timelineEvents]
  );

  return (
    <Screen edges={['top']}>
      <View style={{ paddingTop: spacing.md, marginBottom: spacing.lg }}>
        <Text style={[type.caption, { color: colors.textSecondary }]}>Timeline</Text>
        <Text style={[type.h1, { color: colors.textPrimary, marginTop: 2 }]}>
          Su historia juntos
        </Text>
      </View>

      <View>
        {sorted.map((item, idx) => (
          <Animated.View key={item.id} entering={FadeInDown.duration(400).delay(idx * 60)}>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ width: 40, alignItems: 'center' }}>
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: colors.accentSoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: 17 }}>{item.emoji}</Text>
                </View>
                {idx < sorted.length - 1 ? (
                  <View style={{ flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 }} />
                ) : null}
              </View>

              <View style={{ flex: 1, paddingLeft: spacing.sm, paddingBottom: spacing.lg }}>
                <Card>
                  {item.photo ? (
                    <Image
                      source={{ uri: item.photo }}
                      style={{ width: '100%', height: 140, borderRadius: 14, marginBottom: spacing.sm }}
                      contentFit="cover"
                    />
                  ) : null}
                  <Text style={[type.caption, { color: colors.accent }]}>{formatDate(item.date, { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
                  <Text style={[type.h3, { color: colors.textPrimary, marginTop: 2, marginBottom: 4 }]}>
                    {item.title}
                  </Text>
                  <Text style={[type.body, { color: colors.textSecondary }]}>{item.description}</Text>
                  {item.location ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs }}>
                      <Ionicons name="location-outline" size={13} color={colors.textTertiary} />
                      <Text style={[type.caption, { color: colors.textTertiary }]}>{item.location}</Text>
                    </View>
                  ) : null}
                </Card>
              </View>
            </View>
          </Animated.View>
        ))}
      </View>

      <Fab onPress={() => router.push('/timeline/new' as any)} withTabBar />
    </Screen>
  );
}
