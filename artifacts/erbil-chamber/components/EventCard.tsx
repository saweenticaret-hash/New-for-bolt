import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import type { EventItem } from '@/data/mockData';

interface Props {
  event: EventItem;
  horizontal?: boolean;
  onPress?: () => void;
}

const TYPE_CONFIG = {
  conference: { icon: 'mic-outline', color: '#3B82F6', label: 'Conference' },
  fair: { icon: 'storefront-outline', color: '#F59E0B', label: 'Trade Fair' },
  exhibition: { icon: 'image-outline', color: '#8B5CF6', label: 'Exhibition' },
  workshop: { icon: 'construct-outline', color: '#10B981', label: 'Workshop' },
  forum: { icon: 'people-outline', color: '#0C2461', label: 'Forum' },
};

function formatEventDate(dateStr: string): { day: string; month: string } {
  const d = new Date(dateStr);
  return {
    day: d.getDate().toString(),
    month: d.toLocaleDateString('en-US', { month: 'short' }),
  };
}

export function EventCard({ event, horizontal = false, onPress }: Props) {
  const colors = useColors();
  const type = TYPE_CONFIG[event.type] || TYPE_CONFIG.conference;
  const { day, month } = formatEventDate(event.date);
  const pct = Math.round((event.attendees / event.maxAttendees) * 100);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  if (horizontal) {
    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.hCard,
          { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.92 : 1 },
        ]}
      >
        <View style={[styles.hDateBox, { backgroundColor: colors.primary }]}>
          <Text style={styles.hDay}>{day}</Text>
          <Text style={styles.hMonth}>{month}</Text>
        </View>
        <View style={[styles.hTypeBadge, { backgroundColor: type.color + '18' }]}>
          <Ionicons name={type.icon as any} size={10} color={type.color} />
          <Text style={[styles.hTypeText, { color: type.color }]}>{type.label}</Text>
        </View>
        <Text style={[styles.hTitle, { color: colors.foreground }]} numberOfLines={2}>
          {event.title}
        </Text>
        <View style={styles.hLocation}>
          <Ionicons name="location-outline" size={11} color={colors.mutedForeground} />
          <Text style={[styles.hLocationText, { color: colors.mutedForeground }]} numberOfLines={1}>
            {event.location.split(',')[0]}
          </Text>
        </View>
        {event.registrationOpen && (
          <View style={[styles.hRegBadge, { backgroundColor: colors.green + '18' }]}>
            <Text style={[styles.hRegText, { color: colors.green }]}>Registration Open</Text>
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.92 : 1 },
      ]}
    >
      <View style={[styles.dateBox, { backgroundColor: colors.primary }]}>
        <Text style={styles.day}>{day}</Text>
        <Text style={styles.month}>{month}</Text>
      </View>
      <View style={styles.info}>
        <View style={styles.topRow}>
          <View style={[styles.typeBadge, { backgroundColor: type.color + '18' }]}>
            <Ionicons name={type.icon as any} size={10} color={type.color} />
            <Text style={[styles.typeText, { color: type.color }]}>{type.label}</Text>
          </View>
          {event.registrationOpen && (
            <View style={[styles.openBadge, { backgroundColor: '#D1FAE5' }]}>
              <Text style={[styles.openText, { color: colors.green }]}>Open</Text>
            </View>
          )}
        </View>
        <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={2}>
          {event.title}
        </Text>
        <View style={styles.meta}>
          <Ionicons name="time-outline" size={11} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{event.time}</Text>
          <View style={[styles.sep, { backgroundColor: colors.border }]} />
          <Ionicons name="location-outline" size={11} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]} numberOfLines={1}>
            {event.location.split(',')[0]}
          </Text>
        </View>
        <View style={styles.attendRow}>
          <View style={[styles.progressBg, { backgroundColor: colors.secondary }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${Math.min(pct, 100)}%` as any }]} />
          </View>
          <Text style={[styles.attendText, { color: colors.mutedForeground }]}>
            {event.attendees}/{event.maxAttendees}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
    alignItems: 'flex-start',
  },
  dateBox: {
    width: 48,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  day: {
    color: '#FFFFFF',
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    lineHeight: 22,
  },
  month: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase',
  },
  info: {
    flex: 1,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  typeText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  openBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  openText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 19,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    flex: 1,
  },
  sep: {
    width: 1,
    height: 12,
  },
  attendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBg: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  attendText: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
  },
  // Horizontal
  hCard: {
    width: 190,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 8,
    marginRight: 10,
  },
  hDateBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hDay: {
    color: '#FFFFFF',
    fontSize: 17,
    fontFamily: 'Inter_700Bold',
    lineHeight: 18,
  },
  hMonth: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    textTransform: 'uppercase',
  },
  hTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  hTypeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
  },
  hTitle: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 17,
  },
  hLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  hLocationText: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    flex: 1,
  },
  hRegBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
  },
  hRegText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
  },
});
