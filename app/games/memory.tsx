import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const FALLBACK = ['❤️', '💌', '🌹', '🥂', '✨', '🎁'];

type Card = { key: string; content: string; isPhoto: boolean; matchId: number };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MemoryGame() {
  const { colors } = useTheme();
  const { data } = useData();

  const photoPool = useMemo(
    () => data.timelineEvents.filter((e) => e.photo).map((e) => e.photo as string).slice(0, 6),
    [data.timelineEvents]
  );

  const buildDeck = () => {
    const usePhotos = photoPool.length >= 4;
    const source = usePhotos ? photoPool : FALLBACK;
    const pairs: Card[] = source.flatMap((content, i) => [
      { key: `${i}a`, content, isPhoto: usePhotos, matchId: i },
      { key: `${i}b`, content, isPhoto: usePhotos, matchId: i },
    ]);
    return shuffle(pairs);
  };

  const [deck, setDeck] = useState<Card[]>(buildDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const onFlip = (card: Card) => {
    if (flipped.length === 2 || flipped.includes(card.key) || matched.includes(card.matchId)) return;
    const nextFlipped = [...flipped, card.key];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstKey, secondKey] = nextFlipped;
      const first = deck.find((c) => c.key === firstKey)!;
      const second = deck.find((c) => c.key === secondKey)!;
      if (first.matchId === second.matchId) {
        setTimeout(() => {
          setMatched((m) => [...m, first.matchId]);
          setFlipped([]);
        }, 400);
      } else {
        setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  const restart = () => {
    setDeck(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const won = matched.length === deck.length / 2;

  return (
    <Screen edges={['top']}>
      <BackHeader title="Memorama" />

      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.md }]}>
        Movimientos: {moves}
      </Text>

      {won ? (
        <Animated.View entering={ZoomIn.duration(400)} style={{ marginBottom: spacing.lg }}>
          <Card variant="accent" style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 36 }}>🎉</Text>
            <Text style={[type.h3, { color: colors.accentDeep, marginTop: 4 }]}>
              ¡Completado en {moves} movimientos!
            </Text>
          </Card>
        </Animated.View>
      ) : null}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {deck.map((card) => {
          const isFlipped = flipped.includes(card.key) || matched.includes(card.matchId);
          return (
            <AnimatedPressable key={card.key} onPress={() => onFlip(card)} style={{ width: '31%' }}>
              <View
                style={{
                  aspectRatio: 1,
                  borderRadius: 14,
                  backgroundColor: isFlipped ? colors.surface : colors.accentSoft,
                  borderWidth: 1,
                  borderColor: colors.borderSoft,
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {isFlipped ? (
                  card.isPhoto ? (
                    <Image source={{ uri: card.content }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
                  ) : (
                    <Text style={{ fontSize: 28 }}>{card.content}</Text>
                  )
                ) : (
                  <Text style={{ fontSize: 20, opacity: 0.5 }}>?</Text>
                )}
              </View>
            </AnimatedPressable>
          );
        })}
      </View>

      <View style={{ marginTop: spacing.lg }}>
        <Button label="Reiniciar" variant="secondary" onPress={restart} />
      </View>
    </Screen>
  );
}
