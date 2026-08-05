import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useChamberContent } from '@/lib/chamber-api';

const CATEGORY_CONFIG: Record<string, { color: string; label: string }> = {
  news: { color: '#3B82F6', label: 'News' },
  announcement: { color: '#8B5CF6', label: 'Announcement' },
  regulation: { color: '#F59E0B', label: 'Regulation' },
  investment: { color: '#10B981', label: 'Investment' },
  tax: { color: '#EF4444', label: 'Tax' },
};

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const { data: newsItems = [], isLoading, isError, refetch } = useChamberContent();

  const article = newsItems.find((n) => n.id === id);

  if (isLoading || isError || !article) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.foreground }]}>
          {isLoading ? 'Loading article...' : isError ? 'Could not load article' : 'Article not found'}
        </Text>
        {isError && (
          <TouchableOpacity onPress={() => refetch()}>
            <Text style={[styles.back, { color: colors.primary }]}>Try again</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.back, { color: colors.primary }]}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const cat = CATEGORY_CONFIG[article.category] || CATEGORY_CONFIG.news;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={[styles.iconBtn, { backgroundColor: colors.secondary }]}>
            <Ionicons name="share-outline" size={18} color={colors.foreground} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconBtn, { backgroundColor: colors.secondary }]}>
            <Ionicons name="bookmark-outline" size={18} color={colors.foreground} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.meta}>
          <View style={[styles.catBadge, { backgroundColor: cat.color + '18' }]}>
            <Text style={[styles.catText, { color: cat.color }]}>{cat.label}</Text>
          </View>
          <Text style={[styles.date, { color: colors.mutedForeground }]}>
            {new Date(article.publishedAt).toLocaleDateString('en-US', {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            })}
          </Text>
        </View>

        <Text style={[styles.title, { color: colors.foreground }]}>{article.title}</Text>

        {article.titleAr && (
          <Text style={[styles.titleAr, { color: colors.mutedForeground }]}>{article.titleAr}</Text>
        )}

        <View style={[styles.metaRow, { borderColor: colors.border }]}>
          <View style={styles.metaItem}>
            <Ionicons name="business-outline" size={14} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{article.source}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={14} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{article.readTime} min read</Text>
          </View>
        </View>

        <Text style={[styles.summary, { color: colors.foreground, backgroundColor: colors.secondary }]}>
          {article.summary}
        </Text>

        <Text style={[styles.body, { color: colors.foreground }]}>{article.content}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
  back: { fontSize: 15, fontFamily: 'Inter_500Medium' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 4 },
  headerRight: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 60 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  catBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  catText: { fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  date: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  title: { fontSize: 22, fontFamily: 'Inter_700Bold', lineHeight: 30, marginBottom: 8 },
  titleAr: { fontSize: 16, fontFamily: 'Inter_400Regular', lineHeight: 24, marginBottom: 16, textAlign: 'right' },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginBottom: 20,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  summary: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    lineHeight: 22,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    fontStyle: 'italic',
  },
  body: { fontSize: 15, fontFamily: 'Inter_400Regular', lineHeight: 24 },
});
