import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons } from '@/components/Icon';
import type { MarketPrice } from '@/data/mockData';

interface Props {
  item: MarketPrice;
  compact?: boolean;
}

function formatPrice(price: number, currency: string): string {
  if (price >= 1_000_000) return `${(price / 1_000_000).toFixed(2)}M ${currency}`;
  if (price >= 1_000) return `${price.toLocaleString()} ${currency}`;
  return `${price.toFixed(2)} ${currency}`;
}

function formatUpdated(value: string): string {
  const isoTimestamp = value.match(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/)?.[0];
  const timestamp = Date.parse(isoTimestamp ?? value);
  if (Number.isNaN(timestamp)) return value;
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function MarketPriceCard({ item, compact = false }: Props) {
  const colors = useColors();
  const percentageChange = item.changePercent;
  const isUp = percentageChange > 0;
  const isFlat = percentageChange === 0;
  const changeColor = isFlat ? colors.mutedForeground : isUp ? colors.green : colors.red;
  const changeIcon = isFlat ? 'remove' : isUp ? 'trending-up' : 'trending-down';

  const categoryIcon: Record<string, string> = {
    gold: 'diamond',
    currency: 'swap-horizontal',
    oil: 'water',
    fuel: 'flame',
    commodity: 'cube',
  };

  return (
    <View style={[styles.card, compact && styles.compact, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.iconBg, { backgroundColor: colors.secondary }]}>
        <Ionicons name={categoryIcon[item.category] as any} size={compact ? 16 : 18} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }, compact && styles.nameCompact]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.price, { color: colors.foreground }, compact && styles.priceCompact]}>
          {formatPrice(item.price, item.currency)}{item.unit}
        </Text>
      </View>
      <View style={styles.changeWrapper}>
        <View style={[styles.changeBadge, { backgroundColor: isFlat ? colors.muted : isUp ? '#D1FAE5' : '#FEE2E2' }]}>
          <Ionicons name={changeIcon as any} size={10} color={changeColor} />
          <Text style={[styles.changeText, { color: changeColor }]}>
            {isUp ? '+' : ''}{percentageChange.toFixed(2)}%
          </Text>
        </View>
        <Text style={[styles.time, { color: colors.mutedForeground }]}>{formatUpdated(item.updatedAt)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
    marginBottom: 10,
  },
  compact: {
    padding: 10,
    marginBottom: 6,
  },
  iconBg: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  nameCompact: {
    fontSize: 12,
  },
  price: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
  },
  priceCompact: {
    fontSize: 13,
  },
  changeWrapper: {
    alignItems: 'flex-end',
    gap: 4,
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 20,
  },
  changeText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
  },
  time: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
  },
});
