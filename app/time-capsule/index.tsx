import React, { useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BackHeader } from '../../src/components/BackHeader';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { ChipSelector } from '../../src/components/ChipSelector';
import { DateField } from '../../src/components/DateField';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { TextField } from '../../src/components/TextField';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { daysUntil, formatDate } from '../../src/utils/dateUtils';

export default function TimeCapsuleScreen() {
  const { colors } = useTheme();
  const { data, addTimeCapsule } = useData();
  const couple = data.coupleInfo;
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [author, setAuthor] = useState<'A' | 'B'>('A');
  const [unlockDate, setUnlockDate] = useState(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d;
  });

  const submit = () => {
    if (!title.trim() || !message.trim()) return;
    addTimeCapsule({ title: title.trim(), message: message.trim(), author, unlockDate });
    setTitle('');
    setMessage('');
  };

  const sorted = [...data.timeCapsules].sort((a, b) => a.unlockDate.getTime() - b.unlockDate.getTime());

  return (
    <Screen edges={['top']}>
      <BackHeader title="Cápsula del tiempo" />

      <Card style={{ marginBottom: spacing.lg }}>
        <SectionHeader title="Guardar un mensaje para el futuro" />
        <TextField label="Título" placeholder="Ej. Para nuestro décimo aniversario" value={title} onChangeText={setTitle} />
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
        <DateField label="Abrir el" value={unlockDate} onChange={setUnlockDate} />
        <TextField
          label="Mensaje"
          placeholder="Escribe algo para su yo del futuro..."
          value={message}
          onChangeText={setMessage}
          multiline
          style={{ minHeight: 100, textAlignVertical: 'top' }}
        />
        <Button label="Guardar cápsula" onPress={submit} disabled={!title.trim() || !message.trim()} />
      </Card>

      <SectionHeader title="Sus cápsulas" />
      {sorted.length === 0 ? (
        <Text style={[type.body, { color: colors.textSecondary }]}>Aún no han guardado ninguna cápsula.</Text>
      ) : (
        <View style={{ gap: spacing.sm }}>
          {sorted.map((c, idx) => {
            const locked = daysUntil(c.unlockDate) > 0;
            return (
              <Animated.View key={c.id} entering={FadeInDown.duration(350).delay(idx * 50)}>
                <Card variant={locked ? 'alt' : 'surface'}>
                  <Text style={[type.h3, { color: colors.textPrimary }]}>{locked ? '🔒 ' : '💌 '}{c.title}</Text>
                  <Text style={[type.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                    De {c.author === 'A' ? couple.nameA : couple.nameB}
                  </Text>
                  {locked ? (
                    <Text style={[type.caption, { color: colors.accent, marginTop: 4 }]}>
                      Se abre el {formatDate(c.unlockDate, { day: 'numeric', month: 'long', year: 'numeric' })}
                    </Text>
                  ) : (
                    <Text style={[type.body, { color: colors.textPrimary, marginTop: spacing.sm }]}>{c.message}</Text>
                  )}
                </Card>
              </Animated.View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}
