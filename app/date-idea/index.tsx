import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { ChipSelector } from '../../src/components/ChipSelector';
import { Screen } from '../../src/components/Screen';
import { Budget, DateIdea, Distance, Setting, TimeAvailable, Weather, dateIdeas } from '../../src/data/dateIdeas';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';

export default function DateIdeaScreen() {
  const { colors } = useTheme();
  const [budget, setBudget] = useState<Budget>('bajo');
  const [time, setTime] = useState<TimeAvailable>('medio');
  const [weather, setWeather] = useState<Weather>('cualquiera');
  const [distance, setDistance] = useState<Distance>('cerca');
  const [setting, setSetting] = useState<Setting>('interior');
  const [result, setResult] = useState<DateIdea | null>(null);
  const [spinKey, setSpinKey] = useState(0);

  const surprise = () => {
    const matches = dateIdeas.filter(
      (d) =>
        d.budget === budget &&
        d.time === time &&
        (d.weather === weather || d.weather === 'cualquiera' || weather === 'cualquiera') &&
        d.distance === distance &&
        d.setting === setting
    );
    const pool = matches.length > 0 ? matches : dateIdeas;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setResult(pick);
    setSpinKey((k) => k + 1);
  };

  return (
    <Screen edges={['top']}>
      <BackHeader title="Sorpréndeme" />

      <Text style={[type.body, { color: colors.textSecondary, marginBottom: spacing.lg }]}>
        Ajusta los filtros y deja que Poshitos elija su próxima cita.
      </Text>

      <Card style={{ marginBottom: spacing.lg, gap: spacing.md }}>
        <View>
          <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Presupuesto</Text>
          <ChipSelector value={budget} onChange={setBudget} options={[
            { value: 'bajo', label: 'Bajo' }, { value: 'medio', label: 'Medio' }, { value: 'alto', label: 'Alto' },
          ]} />
        </View>
        <View>
          <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Tiempo disponible</Text>
          <ChipSelector value={time} onChange={setTime} options={[
            { value: 'corto', label: '1-2 horas' }, { value: 'medio', label: 'Medio día' }, { value: 'largo', label: 'Todo el día' },
          ]} />
        </View>
        <View>
          <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Clima</Text>
          <ChipSelector value={weather} onChange={setWeather} options={[
            { value: 'cualquiera', label: 'Cualquiera' }, { value: 'soleado', label: 'Soleado' }, { value: 'lluvioso', label: 'Lluvioso' },
          ]} />
        </View>
        <View>
          <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Distancia</Text>
          <ChipSelector value={distance} onChange={setDistance} options={[
            { value: 'cerca', label: 'Cerca' }, { value: 'lejos', label: 'Lejos' },
          ]} />
        </View>
        <View>
          <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>Ambiente</Text>
          <ChipSelector value={setting} onChange={setSetting} options={[
            { value: 'interior', label: 'Interior' }, { value: 'exterior', label: 'Exterior' },
          ]} />
        </View>
      </Card>

      <Button label="Sorpréndeme" icon="shuffle" onPress={surprise} size="lg" />

      {result ? (
        <Animated.View key={spinKey} entering={ZoomIn.duration(400)} style={{ marginTop: spacing.lg }}>
          <Card variant="accent">
            <Text style={{ fontSize: 40, marginBottom: spacing.sm }}>{result.emoji}</Text>
            <Text style={[type.h2, { color: colors.accentDeep }]}>{result.title}</Text>
            <Text style={[type.body, { color: colors.accentDeep, marginTop: 6, opacity: 0.85 }]}>
              {result.description}
            </Text>
          </Card>
        </Animated.View>
      ) : null}
    </Screen>
  );
}
