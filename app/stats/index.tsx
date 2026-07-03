import { Ionicons } from '@expo/vector-icons';
import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { stats as seedStats } from '../../src/data/mockData';
import { useData } from '../../src/store/DataStore';
import { useTimeTogether } from '../../src/hooks/useTimeTogether';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { fontFamily, type } from '../../src/theme/typography';

function Tile({
  icon,
  value,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string | number;
  label: string;
}) {
  const { colors } = useTheme();
  return (
    <Card style={{ width: '47%' }}>
      <Ionicons name={icon} size={20} color={colors.accent} style={{ marginBottom: spacing.xs }} />
      <Text style={{ fontFamily: fontFamily.display, fontSize: 26, color: colors.textPrimary }}>{value}</Text>
      <Text style={[type.caption, { color: colors.textSecondary, marginTop: 2 }]}>{label}</Text>
    </Card>
  );
}

export default function StatsScreen() {
  const { colors } = useTheme();
  const { data } = useData();
  const time = useTimeTogether(data.coupleInfo.relationshipStart);

  const photos = useMemo(
    () =>
      data.timelineEvents.filter((e) => e.photo).length + data.journalEntries.filter((e) => e.photo).length,
    [data.timelineEvents, data.journalEntries]
  );

  const restaurants = useMemo(() => data.places.filter((p) => p.category === 'Restaurante').length, [data.places]);
  const trips = useMemo(
    () => data.places.filter((p) => p.category === 'Viaje').length + data.calendarEvents.filter((e) => e.type === 'trip').length,
    [data.places, data.calendarEvents]
  );
  const dates = useMemo(() => data.calendarEvents.filter((e) => e.type === 'date').length + seedStats.datesCompleted, [data.calendarEvents]);

  return (
    <Screen edges={['top']}>
      <BackHeader title="Estadísticas" />

      <Animated.View entering={FadeInDown.duration(400)}>
        <Card variant="accent" style={{ marginBottom: spacing.lg, alignItems: 'center' }}>
          <Text style={[type.caption, { color: colors.accentDeep }]}>Días juntos</Text>
          <Text style={{ fontFamily: fontFamily.display, fontSize: 40, color: colors.accentDeep }}>
            {time.totalDays}
          </Text>
        </Card>
      </Animated.View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, rowGap: spacing.sm }}>
        <Tile icon="wine-outline" value={dates} label="Citas realizadas" />
        <Tile icon="restaurant-outline" value={restaurants || seedStats.restaurantsVisited} label="Restaurantes" />
        <Tile icon="airplane-outline" value={trips || seedStats.trips} label="Viajes" />
        <Tile icon="images-outline" value={photos || seedStats.photos} label="Fotos" />
        <Tile icon="videocam-outline" value={seedStats.videos} label="Videos" />
        <Tile icon="mail-outline" value={data.letters.length} label="Cartas" />
        <Tile icon="film-outline" value={seedStats.moviesWatched} label="Películas vistas" />
        <Tile icon="musical-notes-outline" value={data.songs.length} label="Canciones compartidas" />
      </View>
    </Screen>
  );
}
