import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';
import { fontFamily, type } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';
import { Ionicons } from '@expo/vector-icons';

export function DateField({
  label,
  value,
  onChange,
  mode = 'date',
}: {
  label: string;
  value: Date;
  onChange: (d: Date) => void;
  mode?: 'date' | 'time';
}) {
  const { colors } = useTheme();
  const [show, setShow] = useState(false);

  const formatted =
    mode === 'date'
      ? value.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
      : value.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={[type.caption, { color: colors.textSecondary, marginBottom: spacing.xs }]}>
        {label}
      </Text>
      <AnimatedPressable onPress={() => setShow(true)}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.md,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm + 2,
          }}
        >
          <Text style={{ fontFamily: fontFamily.regular, fontSize: 15, color: colors.textPrimary }}>
            {formatted}
          </Text>
          <Ionicons name={mode === 'date' ? 'calendar-outline' : 'time-outline'} size={18} color={colors.textSecondary} />
        </View>
      </AnimatedPressable>
      {show ? (
        <DateTimePicker
          value={value}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_event, date) => {
            setShow(Platform.OS === 'ios');
            if (date) onChange(date);
          }}
        />
      ) : null}
      {show && Platform.OS === 'ios' ? (
        <AnimatedPressable onPress={() => setShow(false)}>
          <Text style={{ color: colors.accent, fontFamily: fontFamily.semibold, textAlign: 'right', marginTop: 4 }}>
            Listo
          </Text>
        </AnimatedPressable>
      ) : null}
    </View>
  );
}
