import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { Screen } from '../../src/components/Screen';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

type Prompt = { id: string; label: string; icon: keyof typeof Ionicons.glyphMap; response: string };

const prompts: Prompt[] = [
  {
    id: 'date',
    label: 'Proponer una idea de cita',
    icon: 'sparkles-outline',
    response:
      'Una idea para hoy: preparen una "cena a ciegas" — cada uno cocina un platillo sorpresa para el otro sin decir qué es hasta que esté listo. Cierre la noche viendo las fotos de su último viaje juntos.',
  },
  {
    id: 'letter',
    label: 'Escribir una carta',
    icon: 'mail-outline',
    response:
      '"Hoy quiero recordarte algo simple: contigo hasta los días comunes se sienten especiales. Gracias por elegirme cada día, incluso en los momentos difíciles. Te amo más de lo que las palabras pueden decir."',
  },
  {
    id: 'gift',
    label: 'Recomendar un regalo',
    icon: 'gift-outline',
    response:
      'Basado en su Wishlist, podría encantarle algo relacionado a fotografía o algo hecho a mano con una foto de un recuerdo importante. Un álbum físico con sus mejores fotos también sería un acierto seguro.',
  },
  {
    id: 'summary',
    label: 'Resumir el mes',
    icon: 'document-text-outline',
    response:
      'Este mes han compartido nuevas entradas de diario, agregaron momentos a su timeline y mantuvieron un estado de ánimo mayormente positivo. Parece que fue un buen mes para ustedes dos.',
  },
  {
    id: 'weather',
    label: 'Sugerir plan según el clima',
    icon: 'partly-sunny-outline',
    response:
      'Si el clima está soleado, aprovechen para un picnic o una caminata al aire libre. Si está lluvioso, es el momento perfecto para su maratón de películas pendiente.',
  },
  {
    id: 'reminder',
    label: 'Recordar fechas importantes',
    icon: 'notifications-outline',
    response:
      'Revisen su Calendario: tienen eventos próximos marcados con recordatorio automático. Poshitos les avisará con anticipación para que no se les pase ninguna fecha especial.',
  },
];

export default function AiScreen() {
  const { colors } = useTheme();
  const [active, setActive] = useState<Prompt | null>(null);

  return (
    <Screen edges={['top']}>
      <BackHeader title="Asistente IA" />

      <Card variant="alt" style={{ marginBottom: spacing.lg }}>
        <Text style={[type.caption, { color: colors.textSecondary }]}>
          Vista previa · Este asistente usa respuestas de ejemplo. Conectar un modelo de lenguaje real (como la
          API de Claude) es el siguiente paso para que las respuestas sean generadas dinámicamente.
        </Text>
      </Card>

      <Text style={[type.h3, { color: colors.textPrimary, marginBottom: spacing.sm }]}>¿En qué les ayudo?</Text>
      <View style={{ gap: spacing.sm, marginBottom: spacing.lg }}>
        {prompts.map((p) => (
          <AnimatedPressable key={p.id} onPress={() => setActive(p)}>
            <Card variant={active?.id === p.id ? 'accent' : 'surface'}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <Ionicons name={p.icon} size={18} color={active?.id === p.id ? colors.accentDeep : colors.accent} />
                <Text style={[type.bodyMedium, { color: active?.id === p.id ? colors.accentDeep : colors.textPrimary }]}>
                  {p.label}
                </Text>
              </View>
            </Card>
          </AnimatedPressable>
        ))}
      </View>

      {active ? (
        <Animated.View entering={FadeInDown.duration(300)}>
          <Card>
            <Text style={[type.caption, { color: colors.accent, marginBottom: spacing.xs }]}>Poshitos IA</Text>
            <Text style={[type.body, { color: colors.textPrimary }]}>{active.response}</Text>
          </Card>
        </Animated.View>
      ) : null}
    </Screen>
  );
}
