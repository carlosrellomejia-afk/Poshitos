import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Card } from '../../src/components/Card';
import { ChipSelector } from '../../src/components/ChipSelector';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { TextField } from '../../src/components/TextField';
import { Button } from '../../src/components/Button';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { dayOfYear } from '../../src/utils/dateUtils';

export default function ReasonsScreen() {
  const { colors } = useTheme();
  const { data, addReason } = useData();
  const couple = data.coupleInfo;
  const [text, setText] = useState('');
  const [author, setAuthor] = useState<'A' | 'B'>('A');

  const reasonOfTheDay = useMemo(() => {
    if (data.reasons.length === 0) return null;
    return data.reasons[dayOfYear(new Date()) % data.reasons.length];
  }, [data.reasons]);

  const submit = () => {
    if (!text.trim()) return;
    addReason(author, text.trim());
    setText('');
  };

  return (
    <Screen edges={['top']}>
      <BackHeader title="Razones para amarte" />

      {reasonOfTheDay ? (
        <Animated.View entering={FadeInDown.duration(400)}>
          <Card variant="accent" style={{ marginBottom: spacing.lg }}>
            <Text style={[type.caption, { color: colors.accentDeep }]}>Razón de hoy</Text>
            <Text style={[type.quote, { color: colors.accentDeep, marginTop: 6 }]}>
              “{reasonOfTheDay.text}”
            </Text>
          </Card>
        </Animated.View>
      ) : null}

      <Card style={{ marginBottom: spacing.lg }}>
        <SectionHeader title="Agregar una razón" />
        <View style={{ marginBottom: spacing.sm }}>
          <ChipSelector
            value={author}
            onChange={setAuthor}
            options={[
              { value: 'A', label: couple.nameA },
              { value: 'B', label: couple.nameB },
            ]}
          />
        </View>
        <TextField label="Razón" placeholder="Escribe por qué la amas o lo amas..." value={text} onChangeText={setText} />
        <Button label="Guardar" onPress={submit} disabled={!text.trim()} />
      </Card>

      <SectionHeader title="Todas las razones" />
      <View style={{ gap: spacing.sm }}>
        {data.reasons.map((r, idx) => (
          <Animated.View key={r.id} entering={FadeInDown.duration(350).delay(idx * 40)}>
            <Card variant="alt">
              <Text style={[type.body, { color: colors.textPrimary }]}>{r.text}</Text>
              <Text style={[type.caption, { color: colors.textTertiary, marginTop: 4 }]}>
                — {r.author === 'A' ? couple.nameA : couple.nameB}
              </Text>
            </Card>
          </Animated.View>
        ))}
      </View>
    </Screen>
  );
}
