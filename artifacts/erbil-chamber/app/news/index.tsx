import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useRouter } from 'expo-router';
import { NewsCard } from '@/components/NewsCard';
import type { NewsItem } from '@/data/mockData';
import { useChamberContent } from '@/lib/chamber-api';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'news', label: 'News' },
  { key: 'announcement', label: 'Announcements' },
  { key: 'regulation', label: 'Regulations' },
  { key: 'investment', label: 'Investment' },
  { key: 'tax', label: 'Tax' },
];

export default function NewsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const [filter, setFilter] = useState('all');
  const { data: liveNews = [], isLoading, isError, refetch } = useChamberContent();

  const filtered = filter === 'all'
    ? liveNews
    : liveNews.filter((n) => n.category === filter);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <View style={styles.titleRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.foreground }]}>News & Announcements</Text>
        </View>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={FILTERS}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.filterRow}
          renderItem={({ item }) => {
            const active = filter === item.key;
            return (
              <TouchableOpacity
                onPress={() => setFilter(item.key)}
                style={[styles.chip, { backgroundColor: active ? colors.primary : colors.card, borderColor: active ? colors.primary : colors.border }]}
              >
                <Text style={[styles.chipText, { color: active ? '#fff' : colors.foreground }]}>{item.label}</Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <FlatList
         data={isLoading || isError ? [] : filtered}
        renderItem={({ item }: { item: NewsItem }) => <NewsCard item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!!filtered.length}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="newspaper-outline" size={48} color={colors.mutedForeground} />
             <Text style={[styles.emptyText, { color: colors.foreground }]}>
               {isLoading ? 'Loading articles...' : isError ? 'Could not load articles' : 'No articles found'}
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
  header: { paddingHorizontal: 16, paddingBottom: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  title: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  filterRow: { gap: 8, paddingBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  chipText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  list: { paddingHorizontal: 16, paddingTop: 8 },
  empty: { alignItems: 'center', gap: 8, paddingTop: 60 },
  emptyText: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
});
