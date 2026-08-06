import React, { useState } from 'react';
import { Platform, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { MarketPriceCard } from '@/components/MarketPriceCard';
import { SectionHeader } from '@/components/SectionHeader';
import { useChamberMarketPrices } from '@/lib/chamber-api';

const CATEGORIES = [
  { key: 'all', label: 'All', icon: 'grid-outline' },
  { key: 'gold', label: 'Gold', icon: 'diamond-outline' },
  { key: 'currency', label: 'Currency', icon: 'swap-horizontal-outline' },
  { key: 'oil', label: 'Oil', icon: 'water-outline' },
  { key: 'fuel', label: 'Fuel', icon: 'flame-outline' },
  { key: 'commodity', label: 'Commodities', icon: 'cube-outline' },
] as const;

type CatKey = 'all' | 'gold' | 'currency' | 'oil' | 'fuel' | 'commodity';

export default function MarketScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [selectedCat, setSelectedCat] = useState<CatKey>('all');
  const [refreshing, setRefreshing] = useState(false);
  const { data: livePrices, isLoading, isError, refetch } = useChamberMarketPrices();
  const prices = livePrices ?? [];

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  const filtered = selectedCat === 'all'
    ? prices
    : prices.filter((p) => p.category === selectedCat);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const positiveCount = filtered.filter((p) => p.changePercent > 0).length;
  const negativeCount = filtered.filter((p) => p.changePercent < 0).length;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <View style={styles.titleRow}>
          <View>
            <Text style={[styles.title, { color: colors.foreground }]}>Market Prices</Text>
            <View style={styles.timeRow}>
              <Ionicons name="time-outline" size={12} color={colors.mutedForeground} />
              <Text style={[styles.time, { color: colors.mutedForeground }]}>
                Updated {timeStr} · {dateStr}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.refreshBtn, { backgroundColor: colors.secondary }]}
            onPress={onRefresh}
          >
            <Ionicons name="refresh-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Market Mood */}
        <View style={[styles.moodBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.moodItem, { borderRightWidth: 1, borderRightColor: colors.border }]}>
            <Text style={[styles.moodNum, { color: colors.green }]}>{positiveCount}</Text>
            <View style={styles.moodLabel}>
              <Ionicons name="trending-up" size={11} color={colors.green} />
              <Text style={[styles.moodText, { color: colors.green }]}>Rising</Text>
            </View>
          </View>
          <View style={styles.moodItem}>
            <Text style={[styles.moodNum, { color: colors.red }]}>{negativeCount}</Text>
            <View style={styles.moodLabel}>
              <Ionicons name="trending-down" size={11} color={colors.red} />
              <Text style={[styles.moodText, { color: colors.red }]}>Falling</Text>
            </View>
          </View>
          <View style={[styles.moodItem, { borderLeftWidth: 1, borderLeftColor: colors.border }]}>
            <Text style={[styles.moodNum, { color: colors.mutedForeground }]}>
              {filtered.length - positiveCount - negativeCount}
            </Text>
            <View style={styles.moodLabel}>
              <Ionicons name="remove" size={11} color={colors.mutedForeground} />
              <Text style={[styles.moodText, { color: colors.mutedForeground }]}>Stable</Text>
            </View>
          </View>
        </View>

        {/* Category Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                onPress={() => setSelectedCat(cat.key)}
                style={[
                  styles.catTab,
                  {
                    backgroundColor: active ? colors.primary : colors.card,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Ionicons name={cat.icon as any} size={14} color={active ? '#fff' : colors.mutedForeground} />
                <Text style={[styles.catTabText, { color: active ? '#fff' : colors.foreground }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {isLoading || isError ? (
        <View style={styles.state}>
          <Text style={[styles.stateText, { color: colors.foreground }]}>
            {isLoading ? 'Loading market prices...' : 'Could not load market prices'}
          </Text>
          {isError && <TouchableOpacity onPress={() => refetch()}><Text style={{ color: colors.primary }}>Try again</Text></TouchableOpacity>}
        </View>
      ) : null}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === 'web' ? 84 + 34 : 100 }]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {!isLoading && !isError && selectedCat === 'all' ? (
          <>
            {(['gold', 'currency', 'oil', 'fuel', 'commodity'] as const).map((cat) => {
              const items = prices.filter((p) => p.category === cat);
              const catInfo = CATEGORIES.find((c) => c.key === cat)!;
              return (
                <View key={cat} style={styles.section}>
                  <SectionHeader title={catInfo.label} icon={catInfo.icon} />
                  {items.map((item) => (
                    <MarketPriceCard key={item.id} item={item} />
                  ))}
                </View>
              );
            })}
          </>
        ) : !isLoading && !isError ? (
          <View style={styles.section}>
            {filtered.map((item) => (
              <MarketPriceCard key={item.id} item={item} />
            ))}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: { fontSize: 22, fontFamily: 'Inter_700Bold' },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  time: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  refreshBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodBar: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
    overflow: 'hidden',
  },
  moodItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    gap: 3,
  },
  moodNum: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  moodLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  moodText: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
  },
  catScroll: {
    gap: 8,
    paddingBottom: 4,
  },
  catTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  catTabText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  list: { paddingHorizontal: 16, paddingTop: 8 },
  section: { marginBottom: 16 },
  state: { alignItems: 'center', gap: 8, paddingVertical: 32 },
  stateText: { fontSize: 14, fontFamily: 'Inter_500Medium' },
});
