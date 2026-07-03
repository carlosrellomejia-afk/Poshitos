import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo } from 'react';
import { Dimensions, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTimeTogether } from '../../src/hooks/useTimeTogether';
import { spacing } from '../../src/theme/spacing';
import { fontFamily } from '../../src/theme/typography';

const { width } = Dimensions.get('window');
const SLIDE_WIDTH = width - spacing.lg * 2;

function Slide({
  colors,
  eyebrow,
  title,
  subtitle,
}: {
  colors: [string, string];
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: SLIDE_WIDTH,
        borderRadius: 28,
        padding: spacing.xl,
        marginBottom: spacing.md,
        minHeight: 220,
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontFamily: fontFamily.semibold, fontSize: 13, color: 'rgba(255,255,255,0.85)', marginBottom: spacing.sm }}>
        {eyebrow}
      </Text>
      <Text style={{ fontFamily: fontFamily.display, fontSize: 30, color: '#fff', lineHeight: 36 }}>{title}</Text>
      {subtitle ? (
        <Text style={{ fontFamily: fontFamily.medium, fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: spacing.sm }}>
          {subtitle}
        </Text>
      ) : null}
    </LinearGradient>
  );
}

export default function YearWrapScreen() {
  const { data } = useData();
  const time = useTimeTogether(data.coupleInfo.relationshipStart);
  const year = new Date().getFullYear();

  const topPlace = useMemo(
    () => [...data.places].sort((a, b) => b.rating - a.rating)[0],
    [data.places]
  );
  const topSong = data.songs[0];
  const bestMemory = data.timelineEvents[data.timelineEvents.length - 1];
  const photoCount =
    data.timelineEvents.filter((e) => e.photo).length + data.journalEntries.filter((e) => e.photo).length;

  return (
    <Screen edges={['top']}>
      <BackHeader title={`Resumen ${year}`} />

      <Animated.View entering={FadeInDown.duration(400)}>
        <Slide colors={['#E14B4B', '#C63A3E']} eyebrow="SU AÑO JUNTOS" title={`${year}, un capítulo increíble`} subtitle={`${time.totalDays} días compartidos y contando.`} />
      </Animated.View>
      <Animated.View entering={FadeInDown.duration(400).delay(60)}>
        <Slide colors={['#D9A56B', '#C98A3E']} eyebrow="LUGAR FAVORITO" title={topPlace ? topPlace.name : 'Por descubrir'} subtitle={topPlace ? `${topPlace.category} · ${topPlace.rating}★` : 'Agreguen lugares para verlos aquí.'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.duration(400).delay(120)}>
        <Slide colors={['#8B7B9E', '#5B4E70']} eyebrow="CANCIÓN MÁS ESPECIAL" title={topSong ? topSong.title : 'Aún sin canciones'} subtitle={topSong ? topSong.artist : 'Agreguen su primera canción.'} />
      </Animated.View>
      <Animated.View entering={FadeInDown.duration(400).delay(180)}>
        <Slide colors={['#5B9BB8', '#3E7A98']} eyebrow="MEJOR RECUERDO" title={bestMemory ? bestMemory.title : 'Su historia empieza aquí'} subtitle={bestMemory?.description} />
      </Animated.View>
      <Animated.View entering={FadeInDown.duration(400).delay(240)}>
        <Slide colors={['#7DAE8B', '#5B8A6B']} eyebrow="EN NÚMEROS" title={`${photoCount} fotos guardadas`} subtitle={`${data.letters.length} cartas · ${data.timelineEvents.length} momentos en su timeline`} />
      </Animated.View>
    </Screen>
  );
}
