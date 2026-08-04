import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import * as Haptics from 'expo-haptics';
import type { Business } from '@/data/mockData';

interface Props {
  business: Business;
  horizontal?: boolean;
}

function getInitials(name: string): string {
  return name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

export function BusinessCard({ business, horizontal = false }: Props) {
  const colors = useColors();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useApp();
  const fav = isFavorite(business.id);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/company/${business.id}` as any);
  };

  const handleFav = (e: any) => {
    e.stopPropagation();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(business.id);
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
        <View style={[styles.hAvatar, { backgroundColor: business.colorAccent }]}>
          <Text style={styles.avatarText}>{getInitials(business.name)}</Text>
        </View>
        {business.isPremium && (
          <View style={[styles.premiumBadge, { backgroundColor: colors.gold }]}>
            <Ionicons name="star" size={8} color="#fff" />
          </View>
        )}
        <Text style={[styles.hName, { color: colors.foreground }]} numberOfLines={2}>
          {business.name}
        </Text>
        <Text style={[styles.hCat, { color: colors.mutedForeground }]}>{business.category}</Text>
        <View style={styles.hRating}>
          <Ionicons name="star" size={10} color={colors.gold} />
          <Text style={[styles.hRatingText, { color: colors.mutedForeground }]}>{business.rating}</Text>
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
      <View style={[styles.avatar, { backgroundColor: business.colorAccent }]}>
        <Text style={styles.avatarText}>{getInitials(business.name)}</Text>
        {business.isVerified && (
          <View style={[styles.verifiedDot, { backgroundColor: colors.green }]}>
            <Ionicons name="checkmark" size={8} color="#fff" />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
            {business.name}
          </Text>
          {business.isPremium && (
            <View style={[styles.premiumTag, { backgroundColor: colors.gold + '20' }]}>
              <Ionicons name="star" size={9} color={colors.gold} />
              <Text style={[styles.premiumText, { color: colors.gold }]}>PREMIUM</Text>
            </View>
          )}
        </View>
        <View style={styles.metaRow}>
          <View style={[styles.catTag, { backgroundColor: colors.secondary }]}>
            <Text style={[styles.catText, { color: colors.primary }]}>{business.category}</Text>
          </View>
          <Ionicons name="location-outline" size={11} color={colors.mutedForeground} />
          <Text style={[styles.location, { color: colors.mutedForeground }]} numberOfLines={1}>
            {business.address.split(',')[0]}
          </Text>
        </View>
        <View style={styles.statsRow}>
          <Ionicons name="star" size={12} color={colors.gold} />
          <Text style={[styles.rating, { color: colors.foreground }]}>{business.rating}</Text>
          <Text style={[styles.reviews, { color: colors.mutedForeground }]}>({business.reviewCount})</Text>
          <View style={[styles.dot, { backgroundColor: colors.border }]} />
          <Ionicons name="people-outline" size={11} color={colors.mutedForeground} />
          <Text style={[styles.employees, { color: colors.mutedForeground }]}>{business.employees}</Text>
        </View>
      </View>

      <Pressable onPress={handleFav} hitSlop={10} style={styles.favBtn}>
        <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? '#EF4444' : colors.mutedForeground} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
  },
  verifiedDot: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  info: {
    flex: 1,
    gap: 5,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    flex: 1,
  },
  premiumTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 20,
  },
  premiumText: {
    fontSize: 8,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  catTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  catText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
  },
  location: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  reviews: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    marginHorizontal: 2,
  },
  employees: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  favBtn: {
    padding: 4,
  },
  // Horizontal card
  hCard: {
    width: 130,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    gap: 6,
    marginRight: 10,
  },
  hAvatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hName: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
  },
  hCat: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
  hRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  hRatingText: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
  },
});
