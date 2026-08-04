import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import type { NewsItem } from '@/data/mockData';

interface Props {
  item: NewsItem;
  horizontal?: boolean;
}

const CATEGORY_CONFIG = {
  news: { icon: 'newspaper-outline', label: 'News', color: '#3B82F6' },
  announcement: { icon: 'megaphone-outline', label: 'Announcement', color: '#8B5CF6' },
  regulation: { icon: 'document-text-outline', label: 'Regulation', color: '#F59E0B' },
  investment: { icon: 'trending-up-outline', label: 'Investment', color: '#10B981' },
  tax: { icon: 'calculator-outline', label: 'Tax', color: '#EF4444' },
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function NewsCard({ item, horizontal = false }: Props) {
  const colors = useColors();
  const router = useRouter();
  const cat = CATEGORY_CONFIG[item.category] || CATEGORY_CONFIG.news;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/news/${item.id}` as any);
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
        <View style={[styles.hCatBadge, { backgroundColor: cat.color + '18' }]}>
          <Ionicons name={cat.icon as any} size={12} color={cat.color} />
          <Text style={[styles.hCatText, { color: cat.color }]}>{cat.label}</Text>
        </View>
        <Text style={[styles.hTitle, { color: colors.foreground }]} numberOfLines={3}>
          {item.title}
        </Text>
        <View style={styles.hMeta}>
          <Text style={[styles.hDate, { color: colors.mutedForeground }]}>{formatDate(item.publishedAt)}</Text>
          <Text style={[styles.hRead, { color: colors.mutedForeground }]}>{item.readTime} min</Text>
        </View>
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
      <View style={[styles.iconBg, { backgroundColor: cat.color + '15' }]}>
        <Ionicons name={cat.icon as any} size={22} color={cat.color} />
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.catBadge, { backgroundColor: cat.color + '15' }]}>
            <Text style={[styles.catText, { color: cat.color }]}>{cat.label}</Text>
          </View>
          <Text style={[styles.date, { color: colors.mutedForeground }]}>{formatDate(item.publishedAt)}</Text>
        </View>
        <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.summary, { color: colors.mutedForeground }]} numberOfLines={2}>
          {item.summary}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.source, { color: colors.mutedForeground }]}>{item.source}</Text>
          <View style={styles.readRow}>
            <Ionicons name="time-outline" size={11} color={colors.mutedForeground} />
            <Text style={[styles.readTime, { color: colors.mutedForeground }]}>{item.readTime} min</Text>
          </View>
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
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  content: {
    flex: 1,
    gap: 5,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  catText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  date: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 19,
  },
  summary: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 17,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
  },
  readRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  readTime: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  // Horizontal
  hCard: {
    width: 220,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 8,
    marginRight: 10,
  },
  hCatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  hCatText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  hTitle: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
    flex: 1,
  },
  hMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hDate: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  hRead: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
});
