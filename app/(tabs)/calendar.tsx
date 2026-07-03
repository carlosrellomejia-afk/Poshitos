import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AnimatedPressable } from '../../src/components/AnimatedPressable';
import { Card } from '../../src/components/Card';
import { Fab } from '../../src/components/Fab';
import { MonthCalendar } from '../../src/components/MonthCalendar';
import { Screen } from '../../src/components/Screen';
import { SectionHeader } from '../../src/components/SectionHeader';
import { eventTypeMeta } from '../../src/data/eventMeta';
import { useData } from '../../src/store/DataStore';
import { useTheme } from '../../src/theme/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { type } from '../../src/theme/typography';
import { daysUntil, formatDateLong } from '../../src/utils/dateUtils';

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export default function CalendarScreen() {
  const { colors } = useTheme();
  const { data, removeCalendarEvent } = useData();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const dayEvents = useMemo(
    () => data.calendarEvents.filter((e) => isSameDay(e.date, selectedDate)),
    [data.calendarEvents, selectedDate]
  );

  const upcoming = useMemo(
    () =>
      data.calendarEvents
        .filter((e) => daysUntil(e.date) >= 0)
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .slice(0, 6),
    [data.calendarEvents]
  );

  return (
    <Screen edges={['top']}>
      <View style={{ paddingTop: spacing.md, marginBottom: spacing.lg }}>
        <Text style={[type.caption, { color: colors.textSecondary }]}>Calendario</Text>
        <Text style={[type.h1, { color: colors.textPrimary, marginTop: 2 }]}>
          Momentos que importan
        </Text>
      </View>

      <Animated.View entering={FadeInDown.duration(400)}>
        <Card style={{ marginBottom: spacing.lg }}>
          <MonthCalendar
            events={data.calendarEvents}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(400).delay(80)}>
        <SectionHeader title={formatDateLong(selectedDate)} />
        {dayEvents.length === 0 ? (
          <Text style={[type.body, { color: colors.textTertiary, marginBottom: spacing.lg }]}>
            No hay eventos este día.
          </Text>
        ) : (
          <View style={{ gap: spacing.sm, marginBottom: spacing.lg }}>
            {dayEvents.map((e) => {
              const meta = eventTypeMeta[e.type];
              return (
                <Card key={e.id} variant="alt">
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        backgroundColor: meta.color + '22',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name={meta.icon} size={19} color={meta.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[type.h3, { color: colors.textPrimary }]}>{e.title}</Text>
                      <Text style={[type.caption, { color: colors.textSecondary }]}>{meta.label}</Text>
                      {e.notes ? (
                        <Text style={[type.caption, { color: colors.textTertiary, marginTop: 2 }]}>
                          {e.notes}
                        </Text>
                      ) : null}
                    </View>
                    {e.reminder ? (
                      <Ionicons name="notifications" size={16} color={colors.textTertiary} />
                    ) : null}
                    <AnimatedPressable onPress={() => removeCalendarEvent(e.id)} hitSlop={8}>
                      <Ionicons name="trash-outline" size={18} color={colors.textTertiary} />
                    </AnimatedPressable>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(400).delay(140)}>
        <SectionHeader title="Próximos eventos" />
        <View style={{ gap: spacing.sm }}>
          {upcoming.map((e) => {
            const meta = eventTypeMeta[e.type];
            return (
              <AnimatedPressable key={e.id} onPress={() => setSelectedDate(e.date)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    paddingVertical: spacing.xs,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: meta.color,
                    }}
                  />
                  <Text style={[type.bodyMedium, { color: colors.textPrimary, flex: 1 }]}>
                    {e.title}
                  </Text>
                  <Text style={[type.caption, { color: colors.textSecondary }]}>
                    {daysUntil(e.date) === 0 ? 'Hoy' : `${daysUntil(e.date)}d`}
                  </Text>
                </View>
              </AnimatedPressable>
            );
          })}
        </View>
      </Animated.View>

      <Fab onPress={() => router.push('/calendar/new' as any)} withTabBar />
    </Screen>
  );
}
