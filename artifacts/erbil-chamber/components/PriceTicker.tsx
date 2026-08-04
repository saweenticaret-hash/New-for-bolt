import React, { useEffect, useRef } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons } from '@expo/vector-icons';
import { marketPrices } from '@/data/mockData';

const TICKER_ITEMS = [
  { label: 'Gold 24K', price: '$1,950', change: +0.63 },
  { label: 'USD/IQD', price: '1,310', change: -0.15 },
  { label: 'Brent', price: '$82.45', change: -1.02 },
  { label: 'EUR/IQD', price: '1,432', change: +0.39 },
  { label: 'Steel', price: '850K IQD', change: +1.80 },
  { label: 'GBP/IQD', price: '1,645', change: +0.50 },
];

export function PriceTicker() {
  const colors = useColors();
  const scrollRef = useRef<ScrollView>(null);
  const scrollX = useRef(0);

  return (
    <View style={[styles.container, { backgroundColor: colors.navy }]}>
      <View style={[styles.liveTag, { backgroundColor: colors.gold }]}>
        <Text style={[styles.liveText, { color: colors.navyDark }]}>LIVE</Text>
      </View>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <View key={i} style={styles.item}>
            <Text style={[styles.label, { color: 'rgba(255,255,255,0.7)' }]}>{item.label}</Text>
            <Text style={[styles.price, { color: '#FFFFFF' }]}>{item.price}</Text>
            <View style={styles.changeRow}>
              <Ionicons
                name={item.change >= 0 ? 'trending-up' : 'trending-down'}
                size={10}
                color={item.change >= 0 ? colors.green : colors.red}
              />
              <Text style={[styles.change, { color: item.change >= 0 ? colors.green : colors.red }]}>
                {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
              </Text>
            </View>
            <View style={[styles.divider, { backgroundColor: 'rgba(255,255,255,0.15)' }]} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    overflow: 'hidden',
  },
  liveTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginLeft: 12,
    marginRight: 4,
  },
  liveText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 8,
    gap: 0,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  price: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  change: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
  },
  divider: {
    width: 1,
    height: 20,
    marginLeft: 6,
  },
});
