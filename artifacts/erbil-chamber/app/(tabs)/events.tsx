import React, { useState } from 'react';
import {
  FlatList, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { EventCard } from '@/components/EventCard';
import type { EventItem } from '@/data/mockData';
import { useChamberEvents } from '@/lib/chamber-api';
import * as Haptics from 'expo-haptics';

const FILTERS = ['All', 'Conference', 'Forum', 'Exhibition', 'Workshop', 'Fair'];

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', month: 'long', day: 'numeric', year: 'numeric',
  });
}

export default function EventsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [filter, setFilter] = useState('All');
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(new Set());
  const { data: events = [], isLoading, isError, refetch } = useChamberEvents();

  const filtered = filter === 'All'
    ? events
    : events.filter((e) => e.type === filter.toLowerCase());

  const featuredEvent = events.find((e) => e.featured);

  const handleRegister = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setRegisteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderItem = ({ item }: { item: EventItem }) => (
    <View>
      <EventCard event={item} onPress={() => {}} />
      {item.registrationOpen && (
        <TouchableOpacity
          onPress={() => handleRegister(item.id)}
          style={[
            styles.regBtn,
            {
              backgroundColor: registeredIds.has(item.id) ? colors.green : colors.primary,
            },
          ]}
        >
          <Ionicons
            name={registeredIds.has(item.id) ? 'checkmark-circle' : 'calendar-outline'}
            size={16}
            color="#fff"
          />
          <Text style={styles.regBtnText}>
            {registeredIds.has(item.id) ? 'Registered!' : 'Register Now'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Events</Text>
        <Text style={[styles.sub, { color: colors.mutedForeground }]}>
          {events.filter((e) => e.registrationOpen).length} open for registration
        </Text>
      </View>

      {/* Featured Event Banner */}
      {featuredEvent && (
        <View style={styles.featuredWrapper}>
          <Pressable
            style={({ pressed }) => [
              styles.featuredBanner,
              { backgroundColor: colors.primary, opacity: pressed ? 0.95 : 1 },
            ]}
          >
            <View style={[styles.featuredBadge, { backgroundColor: colors.gold }]}>
              <Ionicons name="star" size={10} color="#fff" />
              <Text style={styles.featuredBadgeText}>FEATURED</Text>
            </View>
            <Text style={styles.featuredTitle} numberOfLines={2}>{featuredEvent.title}</Text>
            <View style={styles.featuredMeta}>
              <View style={styles.featuredMetaItem}>
                <Ionicons name="calendar-outline" size={13} color="rgba(255,255,255,0.7)" />
                <Text style={styles.featuredMetaText}>{formatDate(featuredEvent.date)}</Text>
              </View>
              <View style={styles.featuredMetaItem}>
                <Ionicons name="people-outline" size={13} color="rgba(255,255,255,0.7)" />
                <Text style={styles.featuredMetaText}>{featuredEvent.attendees} registered</Text>
              </View>
            </View>
            <View style={styles.featuredFooter}>
              <View style={[styles.featuredRegOpen, { backgroundColor: colors.green + 'CC' }]}>
                <Text style={styles.featuredRegText}>Registration Open</Text>
              </View>
              <TouchableOpacity
                style={styles.featuredBtn}
                onPress={() => handleRegister(featuredEvent.id)}
              >
                <Text style={styles.featuredBtnText}>
                  {registeredIds.has(featuredEvent.id) ? 'Registered' : 'Register Now'}
                </Text>
                <Ionicons name="arrow-forward" size={14} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </Pressable>
        </View>
      )}

      {/* Filter chips */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={FILTERS}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.filterRow}
        renderItem={({ item }) => {
          const active = filter === item;
          return (
            <TouchableOpacity
              onPress={() => setFilter(item)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: active ? colors.primary : colors.card,
                  borderColor: active ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={[styles.filterChipText, { color: active ? '#fff' : colors.foreground }]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
        style={styles.filterList}
      />

      {/* Events List */}
      <FlatList
        data={isLoading || isError ? [] : filtered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Platform.OS === 'web' ? 84 + 34 : 100 },
        ]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!filtered.length}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              {isLoading ? 'Loading events...' : isError ? 'Could not load events' : 'No events found'}
            </Text>
            {isError && (
              <TouchableOpacity onPress={() => refetch()}>
                <Text style={{ color: colors.primary }}>Try again</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  title: { fontSize: 22, fontFamily: 'Inter_700Bold' },
  sub: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 2 },
  featuredWrapper: { paddingHorizontal: 16, marginBottom: 8 },
  featuredBanner: {
    borderRadius: 20,
    padding: 20,
    gap: 8,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  featuredBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
  },
  featuredTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    lineHeight: 24,
  },
  featuredMeta: { gap: 4 },
  featuredMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  featuredMetaText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  featuredRegOpen: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  featuredRegText: {
    color: '#fff',
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
  },
  featuredBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  featuredBtnText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    color: '#0C2461',
  },
  filterList: { maxHeight: 48 },
  filterRow: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  list: { paddingHorizontal: 16, paddingTop: 4 },
  regBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 12,
    borderRadius: 12,
    marginTop: -6,
    marginBottom: 10,
  },
  regBtnText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  empty: { alignItems: 'center', gap: 8, paddingTop: 60 },
  emptyTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
});
