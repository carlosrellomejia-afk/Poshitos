import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AvatarPair } from '../../src/components/AvatarPair';
import { Card } from '../../src/components/Card';
import { Chip } from '../../src/components/Chip';
import { QuickAccessGrid } from '../../src/components/QuickAccessGrid';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { Ionicons } from '@expo/vector-icons';
import { dailyQuotes, moodMeta } from '../../src/data/mockData';
import { features, homeQuickAccess } from '../../src/data/features';
import { useTimeTogether } from '../../src/hooks/useTimeTogether';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { fontFamily, type } from '../../src/theme/typography';
import { dayOfYear, daysUntil, formatDateLong, pad2 } from '../../src/utils/dateUtils';

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <View style={{ alignItems: 'center', minWidth: 44 }}>
      <Text style={{ fontFamily: fontFamily.heading, fontSize: 26, color: '#fff' }}>
        {value}
      </Text>
      <Text style={{ fontFamily: fontFamily.medium, fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>
        {label}
      </Text>
    </View>
  );
}

export default function HomeScreen() {
  const { colors } = useTheme();
  const { data } = useData();
  const couple = data.coupleInfo;
  const time = useTimeTogether(couple.relationshipStart);

  const quote = useMemo(() => dailyQuotes[dayOfYear(new Date()) % dailyQuotes.length], []);

  const nextEvent = useMemo(() => {
    const upcoming = data.calendarEvents
      .filter((e) => daysUntil(e.date) >= 0)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
    return upcoming[0];
  }, [data.calendarEvents]);

  const todayEntry = data.journalEntries[0];
  const quickAccessFeatures = features.filter((f) => homeQuickAccess.includes(f.id));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <Screen edges={['top']}>
      <Animated.View
        entering={FadeInDown.duration(500)}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: spacing.md,
          marginBottom: spacing.lg,
        }}
      >
        <View>
          <Text style={[type.caption, { color: colors.textSecondary }]}>{greeting}</Text>
          <Text style={[type.h1, { color: colors.textPrimary, marginTop: 2 }]}>
            {couple.nameA} & {couple.nameB}
          </Text>
        </View>
        <AnimatedPressable onPress={() => router.push('/settings' as any)}>
          <AvatarPair nameA={couple.nameA} nameB={couple.nameB} size={48} />
        </AnimatedPressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(80)}>
        <LinearGradient
          colors={[colors.accent, colors.accentDeep]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 28,
            padding: spacing.lg,
            marginBottom: spacing.md,
          }}
        >
          <Text style={{ fontFamily: fontFamily.medium, fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>
            Juntos desde el {formatDateLong(couple.relationshipStart)}
          </Text>
          <Text
            style={{
              fontFamily: fontFamily.display,
              fontSize: 44,
              color: '#fff',
              marginTop: 6,
              marginBottom: spacing.md,
            }}
          >
            {time.years}a {time.months}m {time.days}d
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <TimeUnit value={time.hours} label="horas" />
            <TimeUnit value={time.minutes} label="min" />
            <TimeUnit value={time.seconds} label="seg" />
            <TimeUnit value={time.totalDays} label="días totales" />
          </View>
        </LinearGradient>
      </Animated.View>

      {nextEvent ? (
        <Animated.View entering={FadeInDown.duration(500).delay(140)}>
          <AnimatedPressable onPress={() => router.push('/(tabs)/calendar' as any)}>
            <Card style={{ marginBottom: spacing.md }} variant="alt">
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <View
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    backgroundColor: colors.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="calendar" size={22} color={colors.accent} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.caption, { color: colors.textSecondary }]}>
                    Próximo evento · en {daysUntil(nextEvent.date)} días
                  </Text>
                  <Text style={[type.h3, { color: colors.textPrimary, marginTop: 2 }]}>
                    {nextEvent.title}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
              </View>
            </Card>
          </AnimatedPressable>
        </Animated.View>
      ) : null}

      <Animated.View entering={FadeInDown.duration(500).delay(200)}>
        <AnimatedPressable onPress={() => router.push('/(tabs)/diary' as any)}>
          <Card style={{ marginBottom: spacing.md }}>
            <SectionHeader title="Resumen del día" />
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Text style={{ fontSize: 28 }}>{moodMeta[todayEntry.mood].emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[type.body, { color: colors.textPrimary }]} numberOfLines={2}>
                  {todayEntry.text}
                </Text>
                <View style={{ flexDirection: 'row', gap: spacing.xxs, marginTop: spacing.xs }}>
                  <Chip label={moodMeta[todayEntry.mood].label} tone="accent" />
                  {todayEntry.weather ? <Chip label={todayEntry.weather} icon="partly-sunny-outline" /> : null}
                </View>
              </View>
            </View>
          </Card>
        </AnimatedPressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(260)}>
        <Card style={{ marginBottom: spacing.lg }} variant="accent">
          <Text style={[type.quote, { color: colors.accentDeep }]}>“{quote}”</Text>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(500).delay(320)}>
        <SectionHeader title="Accesos rápidos" actionLabel="Ver todo" onAction={() => router.push('/(tabs)/more' as any)} />
        <QuickAccessGrid items={quickAccessFeatures} />
      </Animated.View>
    </Screen>
  );
}
