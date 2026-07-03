import { Image } from 'expo-image';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

type Photo = { uri: string; date: Date; title: string };

const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

export default function AlbumScreen() {
  const { colors } = useTheme();
  const { data } = useData();

  const photos = useMemo<Photo[]>(() => {
    const fromTimeline = data.timelineEvents
      .filter((e) => e.photo)
      .map((e) => ({ uri: e.photo as string, date: e.date, title: e.title }));
    const fromJournal = data.journalEntries
      .filter((e) => e.photo)
      .map((e) => ({ uri: e.photo as string, date: e.date, title: 'Diario' }));
    return [...fromTimeline, ...fromJournal].sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [data.timelineEvents, data.journalEntries]);

  const onThisDay = useMemo(() => {
    const today = new Date();
    return [...data.timelineEvents].filter(
      (e) =>
        e.date.getMonth() === today.getMonth() &&
        e.date.getDate() === today.getDate() &&
        e.date.getFullYear() < today.getFullYear()
    );
  }, [data.timelineEvents]);

  const grouped = useMemo(() => {
    const map = new Map<string, Photo[]>();
    photos.forEach((p) => {
      const key = `${MONTHS[p.date.getMonth()]} ${p.date.getFullYear()}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    });
    return Array.from(map.entries());
  }, [photos]);

  return (
    <Screen edges={['top']}>
      <BackHeader title="Álbum inteligente" />

      {onThisDay.length > 0 ? (
        <Animated.View entering={FadeInDown.duration(400)}>
          <Card variant="accent" style={{ marginBottom: spacing.lg }}>
            <Text style={[type.h3, { color: colors.accentDeep }]}>✨ Hoy hace exactamente</Text>
            {onThisDay.map((e) => (
              <Text key={e.id} style={[type.body, { color: colors.accentDeep, marginTop: 4 }]}>
                {new Date().getFullYear() - e.date.getFullYear()} año(s): {e.title}
              </Text>
            ))}
          </Card>
        </Animated.View>
      ) : null}

      {photos.length === 0 ? (
        <Text style={[type.body, { color: colors.textSecondary }]}>
          Aún no hay fotos. Agrega momentos en el Timeline o el Diario para verlos aquí, organizados
          automáticamente por fecha.
        </Text>
      ) : (
        grouped.map(([label, items], idx) => (
          <Animated.View key={label} entering={FadeInDown.duration(400).delay(idx * 60)} style={{ marginBottom: spacing.lg }}>
            <SectionHeader title={label.charAt(0).toUpperCase() + label.slice(1)} />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
              {items.map((p, i) => (
                <Image
                  key={i}
                  source={{ uri: p.uri }}
                  style={{ width: '32%', aspectRatio: 1, borderRadius: 10 }}
                  contentFit="cover"
                />
              ))}
            </View>
          </Animated.View>
        ))
      )}
    </Screen>
  );
}
