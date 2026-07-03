import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Card } from '../../src/components/Card';
import { Chip } from '../../src/components/Chip';
import { Fab } from '../../src/components/Fab';
import { Screen } from '../../src/components/Screen';
import { moodMeta } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { formatDateLong } from '../../src/utils/dateUtils';

export default function DiaryScreen() {
  const { colors } = useTheme();
  const { data } = useData();
  const couple = data.coupleInfo;

  return (
    <Screen edges={['top']}>
      <View style={{ paddingTop: spacing.md, marginBottom: spacing.lg }}>
        <Text style={[type.caption, { color: colors.textSecondary }]}>Diario compartido</Text>
        <Text style={[type.h1, { color: colors.textPrimary, marginTop: 2 }]}>
          Su día, en palabras
        </Text>
      </View>

      <View style={{ gap: spacing.md }}>
        {data.journalEntries.map((entry, idx) => (
          <Animated.View key={entry.id} entering={FadeInDown.duration(400).delay(idx * 60)}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm }}>
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: entry.author === 'A' ? colors.accent : colors.warning,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: spacing.xs,
                  }}
                >
                  <Text style={{ color: '#fff', fontFamily: 'Manrope_700Bold', fontSize: 13 }}>
                    {(entry.author === 'A' ? couple.nameA : couple.nameB).charAt(0)}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.bodyMedium, { color: colors.textPrimary }]}>
                    {entry.author === 'A' ? couple.nameA : couple.nameB}
                  </Text>
                  <Text style={[type.caption, { color: colors.textTertiary }]}>
                    {formatDateLong(entry.date)}
                  </Text>
                </View>
                <Text style={{ fontSize: 22 }}>{moodMeta[entry.mood].emoji}</Text>
              </View>

              {entry.photo ? (
                <Image
                  source={{ uri: entry.photo }}
                  style={{ width: '100%', height: 150, borderRadius: 14, marginBottom: spacing.sm }}
                  contentFit="cover"
                />
              ) : null}

              <Text style={[type.body, { color: colors.textPrimary }]}>{entry.text}</Text>

              <View style={{ flexDirection: 'row', gap: spacing.xxs, marginTop: spacing.sm }}>
                {entry.weather ? <Chip label={entry.weather} icon="partly-sunny-outline" /> : null}
                {entry.location ? <Chip label={entry.location} icon="location-outline" /> : null}
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>

      <Fab onPress={() => router.push('/diary/new' as any)} withTabBar />
    </Screen>
  );
}
