import React, { useMemo, useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { SearchBar } from '@/components/SearchBar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { BusinessCard } from '@/components/BusinessCard';
import { CATEGORIES } from '@/data/mockData';
import type { Business } from '@/data/mockData';
import { useChamberBusinesses } from '@/lib/chamber-api';

const SORT_OPTIONS = ['Relevance', 'Rating', 'Name A–Z', 'Newest'];

export default function DirectoryScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [sortBy, setSortBy] = useState('Relevance');
  const [showSort, setShowSort] = useState(false);
  const { data: liveBusinesses, isLoading, isError, refetch } = useChamberBusinesses();
  const businesses = liveBusinesses ?? [];

  const filtered = useMemo(() => {
    let list = [...businesses];
    if (selectedCat !== 'All') {
      list = list.filter((b) => b.category === selectedCat);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.nameAr.includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.products.some((p) => p.toLowerCase().includes(q)) ||
          b.services.some((s) => s.toLowerCase().includes(q)) ||
          b.address.toLowerCase().includes(q) ||
          b.membershipNumber.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'Rating') list = list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'Name A–Z') list = list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, selectedCat, sortBy]);

  const renderItem = ({ item }: { item: Business }) => <BusinessCard business={item} />;
  const keyExtractor = (item: Business) => item.id;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Business Directory</Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>{filtered.length} companies found</Text>
          </View>
          <TouchableOpacity
            style={[styles.sortBtn, { backgroundColor: colors.secondary }]}
            onPress={() => setShowSort((s) => !s)}
          >
            <Ionicons name="options-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <View style={styles.searchRow}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name, product, location..."
          />
        </View>
        {showSort && (
          <View style={[styles.sortDropdown, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {SORT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt}
                onPress={() => { setSortBy(opt); setShowSort(false); }}
                style={[styles.sortOption, sortBy === opt && { backgroundColor: colors.secondary }]}
              >
                <Text style={[styles.sortOptionText, { color: sortBy === opt ? colors.primary : colors.foreground }]}>
                  {opt}
                </Text>
                {sortBy === opt && <Ionicons name="checkmark" size={16} color={colors.primary} />}
              </TouchableOpacity>
            ))}
          </View>
        )}
        <CategoryFilter
          categories={CATEGORIES}
          selected={selectedCat}
          onSelect={setSelectedCat}
        />
        {/* Active filters indicator */}
        {(query || selectedCat !== 'All') && (
          <View style={[styles.filterBanner, { backgroundColor: colors.secondary }]}>
            <Ionicons name="filter-outline" size={13} color={colors.primary} />
            <Text style={[styles.filterText, { color: colors.primary }]}>
              {selectedCat !== 'All' ? selectedCat : 'All'} · {filtered.length} results
            </Text>
            <TouchableOpacity onPress={() => { setQuery(''); setSelectedCat('All'); }}>
              <Text style={[styles.clearFilter, { color: colors.primary }]}>Clear</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {isLoading ? (
        <View style={styles.state}>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Loading businesses...</Text>
        </View>
      ) : isError ? (
        <View style={styles.state}>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Could not load businesses</Text>
          <TouchableOpacity onPress={() => refetch()}>
            <Text style={[styles.clearFilter, { color: colors.primary }]}>Try again</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* List */}
      <FlatList
        data={isLoading || isError ? [] : filtered}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Platform.OS === 'web' ? 84 + 34 : 100 },
        ]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!filtered.length}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>No businesses found</Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Try a different keyword or category
            </Text>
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
    paddingBottom: 4,
    zIndex: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 22, fontFamily: 'Inter_700Bold' },
  headerSub: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 2 },
  sortBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: { marginBottom: 4 },
  sortDropdown: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 8,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  sortOptionText: { fontSize: 14, fontFamily: 'Inter_500Medium' },
  filterBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 10,
    borderRadius: 10,
    marginBottom: 4,
    marginTop: 4,
  },
  filterText: { fontSize: 12, fontFamily: 'Inter_500Medium', flex: 1 },
  clearFilter: { fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  list: { paddingHorizontal: 16, paddingTop: 8 },
  empty: { alignItems: 'center', gap: 8, paddingTop: 60 },
  state: { alignItems: 'center', gap: 10, paddingTop: 60 },
  emptyTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center' },
});
