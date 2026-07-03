import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

const games: { id: string; title: string; description: string; icon: keyof typeof Ionicons.glyphMap; route: string }[] = [
  { id: 'memory', title: 'Memorama', description: 'Encuentra las parejas de sus fotos y recuerdos.', icon: 'grid-outline', route: '/games/memory' },
  { id: 'trivia', title: 'Trivia', description: '¿Qué tanto se conocen? Pon a prueba su memoria.', icon: 'help-circle-outline', route: '/quiz' },
  { id: 'guess-date', title: 'Adivina la fecha', description: 'Acierta cuándo ocurrió cada momento de su historia.', icon: 'calendar-outline', route: '/games/guess-date' },
  { id: 'true-false', title: 'Verdadero o falso', description: 'Preguntas rápidas sobre el amor y las relaciones.', icon: 'checkmark-circle-outline', route: '/games/true-false' },
];

export default function GamesScreen() {
  const { colors } = useTheme();

  return (
    <Screen edges={['top']}>
      <BackHeader title="Minijuegos" />

      <View style={{ gap: spacing.md }}>
        {games.map((g) => (
          <AnimatedPressable key={g.id} onPress={() => router.push(g.route as any)}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <View
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 16,
                    backgroundColor: colors.accentSoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name={g.icon} size={21} color={colors.accentDeep} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.h3, { color: colors.textPrimary }]}>{g.title}</Text>
                  <Text style={[type.caption, { color: colors.textSecondary, marginTop: 2 }]}>{g.description}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </View>
            </Card>
          </AnimatedPressable>
        ))}
      </View>
    </Screen>
  );
}
