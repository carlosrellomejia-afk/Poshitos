import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Linking, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Fab } from '../../src/components/Fab';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { formatDate } from '../../src/utils/dateUtils';

export default function MusicScreen() {
  const { colors } = useTheme();
  const { data } = useData();

  return (
    <Screen edges={['top']}>
      <BackHeader title="Su música" />

      <View style={{ gap: spacing.md }}>
        {data.songs.map((song, idx) => (
          <Animated.View key={song.id} entering={FadeInDown.duration(400).delay(idx * 50)}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    backgroundColor: colors.accentSoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="musical-notes" size={20} color={colors.accentDeep} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.h3, { color: colors.textPrimary }]}>{song.title}</Text>
                  <Text style={[type.caption, { color: colors.textSecondary }]}>{song.artist}</Text>
                </View>
                {song.link ? (
                  <AnimatedPressable onPress={() => Linking.openURL(song.link!)} hitSlop={8}>
                    <Ionicons name="play-circle-outline" size={26} color={colors.accent} />
                  </AnimatedPressable>
                ) : null}
              </View>
              <Text style={[type.body, { color: colors.textPrimary, marginTop: spacing.sm }]}>{song.reason}</Text>
              {song.note ? (
                <Text style={[type.caption, { color: colors.textTertiary, marginTop: 4 }]}>{song.note}</Text>
              ) : null}
              <Text style={[type.caption, { color: colors.textTertiary, marginTop: 4 }]}>{formatDate(song.date, { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
            </Card>
          </Animated.View>
        ))}
      </View>

      <Fab onPress={() => router.push('/music/new' as any)} />
    </Screen>
  );
}
