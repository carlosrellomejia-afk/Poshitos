import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { CalendarEvent } from '../data/mockData';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/spacing';
import { fontFamily, type } from '../theme/typography';
import { AnimatedPressable } from './AnimatedPressable';

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function MonthCalendar({
  events,
  selectedDate,
  onSelectDate,
}: {
  events: CalendarEvent[];
  selectedDate: Date;
  onSelectDate: (d: Date) => void;
}) {
  const { colors } = useTheme();
  const [cursor, setCursor] = useState(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));

  const weeks = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    while (cells.length % 7 !== 0) cells.push(null);

    const rows: (Date | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return rows;
  }, [cursor]);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, number>();
    events.forEach((e) => {
      const key = `${e.date.getFullYear()}-${e.date.getMonth()}-${e.date.getDate()}`;
      map.set(key, (map.get(key) ?? 0) + 1);
    });
    return map;
  }, [events]);

  const today = new Date();

  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md }}>
        <AnimatedPressable
          onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
        >
          <Ionicons name="chevron-back" size={20} color={colors.textSecondary} />
        </AnimatedPressable>
        <Text style={[type.h3, { color: colors.textPrimary }]}>
          {MONTH_NAMES[cursor.getMonth()]} {cursor.getFullYear()}
        </Text>
        <AnimatedPressable
          onPress={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
        >
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </AnimatedPressable>
      </View>

      <View style={{ flexDirection: 'row', marginBottom: spacing.xs }}>
        {WEEKDAYS.map((w) => (
          <View key={w} style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontFamily: fontFamily.medium, fontSize: 12, color: colors.textTertiary }}>
              {w}
            </Text>
          </View>
        ))}
      </View>

      {weeks.map((row, ri) => (
        <View key={ri} style={{ flexDirection: 'row', marginBottom: 4 }}>
          {row.map((date, ci) => {
            if (!date) return <View key={ci} style={{ flex: 1, aspectRatio: 1 }} />;
            const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
            const hasEvents = eventsByDay.has(key);
            const selected = isSameDay(date, selectedDate);
            const isToday = isSameDay(date, today);

            return (
              <View key={ci} style={{ flex: 1, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' }}>
                <AnimatedPressable onPress={() => onSelectDate(date)}>
                  <View
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: radius.pill,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: selected ? colors.accent : 'transparent',
                      borderWidth: isToday && !selected ? 1.5 : 0,
                      borderColor: colors.accent,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: selected ? fontFamily.semibold : fontFamily.regular,
                        fontSize: 14,
                        color: selected ? colors.onAccent : colors.textPrimary,
                      }}
                    >
                      {date.getDate()}
                    </Text>
                  </View>
                  {hasEvents ? (
                    <View
                      style={{
                        position: 'absolute',
                        bottom: 1,
                        alignSelf: 'center',
                        width: 4,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: selected ? colors.onAccent : colors.accent,
                      }}
                    />
                  ) : null}
                </AnimatedPressable>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}
