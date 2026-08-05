import React, { useRef } from 'react';
import {
  Animated, Image, Platform, Pressable, RefreshControl, ScrollView,
  StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useRouter } from 'expo-router';
import { PriceTicker } from '@/components/PriceTicker';
import { SectionHeader } from '@/components/SectionHeader';
import { BusinessCard } from '@/components/BusinessCard';
import { NewsCard } from '@/components/NewsCard';
import { EventCard } from '@/components/EventCard';
import { MarketPriceCard } from '@/components/MarketPriceCard';
import { useApp } from '@/context/AppContext';
import { useChamberBusinesses, useChamberContent, useChamberEvents, useChamberInvestments } from '@/lib/chamber-api';

const CATEGORIES = [
  { id: 'industry', label: 'Industry', icon: 'cog-outline' },
  { id: 'food', label: 'Food', icon: 'restaurant-outline' },
  { id: 'construction', label: 'Construction', icon: 'business-outline' },
  { id: 'oil', label: 'Oil & Gas', icon: 'water-outline' },
  { id: 'medical', label: 'Medical', icon: 'medkit-outline' },
  { id: 'tech', label: 'Technology', icon: 'laptop-outline' },
  { id: 'hotels', label: 'Hotels', icon: 'bed-outline' },
  { id: 'transport', label: 'Transport', icon: 'car-outline' },
];

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

const QUICK_STATS = [
  { label: 'Gold 24K', value: '$1,950', change: '+0.63%', up: true, icon: 'diamond-outline' },
  { label: 'USD/IQD', value: '1,310', change: '-0.15%', up: false, icon: 'swap-horizontal-outline' },
  { label: 'Brent Oil', value: '$82.45', change: '-1.02%', up: false, icon: 'water-outline' },
  { label: 'Steel/ton', value: '850K IQD', change: '+1.80%', up: true, icon: 'construct-outline' },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t } = useApp();
  const [refreshing, setRefreshing] = React.useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const { data: businesses = [], refetch: refetchBusinesses } = useChamberBusinesses();
  const { data: newsItems = [], refetch: refetchContent } = useChamberContent();
  const { data: events = [], refetch: refetchEvents } = useChamberEvents();
  const { data: investments = [], refetch: refetchInvestments } = useChamberInvestments();

  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchBusinesses(), refetchContent(), refetchEvents(), refetchInvestments()]);
    setRefreshing(false);
  }, [refetchBusinesses, refetchContent, refetchEvents, refetchInvestments]);

  const headerBg = scrollY.interpolate({
    inputRange: [0, 60],
    outputRange: ['transparent', colors.background],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Fixed Header */}
      <Animated.View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: headerBg }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerBrand}>
            <Image
              source={require('@/assets/images/chamber-seal.png')}
              style={styles.headerLogo}
              resizeMode="contain"
            />
            <View>
              <Text style={[styles.greeting, { color: colors.mutedForeground }]}>{getGreeting()}</Text>
              <Text style={[styles.chamberTitle, { color: colors.primary }]}>Erbil Chamber</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.headerBtn, { backgroundColor: colors.secondary }]}
              onPress={() => router.push('/ai-assistant' as any)}
            >
              <Ionicons name="sparkles-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.headerBtn, { backgroundColor: colors.secondary }]}
              onPress={() => {}}
            >
              <Ionicons name="notifications-outline" size={20} color={colors.primary} />
              <View style={[styles.notifDot, { backgroundColor: colors.gold }]} />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 64, paddingBottom: Platform.OS === 'web' ? 84 + 34 : 100 }]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Hero Banner */}
        <View style={[styles.heroBanner, { backgroundColor: colors.primary }]}>
          <View style={styles.heroLeft}>
            <View style={[styles.heroBadge, { backgroundColor: colors.gold }]}>
              <Ionicons name="shield-checkmark" size={10} color="#fff" />
              <Text style={styles.heroBadgeText}>Official Platform</Text>
            </View>
            <Text style={styles.heroTitle}>Kurdistan's Digital Business Ecosystem</Text>
            <Text style={styles.heroSub}>10,000+ Verified Members</Text>
          </View>
          <View style={styles.heroRight}>
            <Image
              source={require('@/assets/images/chamber-seal.png')}
              style={styles.heroLogo}
              resizeMode="contain"
            />
            <View style={[styles.heroStat, { backgroundColor: 'rgba(255,255,255,0.12)' }]}>
              <Text style={styles.heroStatNum}>15K+</Text>
              <Text style={styles.heroStatLabel}>Companies</Text>
            </View>
            <View style={[styles.heroStat, { backgroundColor: 'rgba(255,255,255,0.12)' }]}>
              <Text style={styles.heroStatNum}>50+</Text>
              <Text style={styles.heroStatLabel}>Sectors</Text>
            </View>
          </View>
        </View>

        {/* Price Ticker */}
        <PriceTicker />

        {/* Quick Stats Grid */}
        <View style={styles.section}>
          <SectionHeader
            title="Market Overview"
            icon="trending-up-outline"
            onSeeAll={() => router.push('/(tabs)/market' as any)}
          />
          <View style={styles.statsGrid}>
            {QUICK_STATS.map((stat, i) => (
              <View key={i} style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.statIcon, { backgroundColor: colors.secondary }]}>
                  <Ionicons name={stat.icon as any} size={16} color={colors.primary} />
                </View>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{stat.label}</Text>
                <Text style={[styles.statValue, { color: colors.foreground }]}>{stat.value}</Text>
                <Text style={[styles.statChange, { color: stat.up ? colors.green : colors.red }]}>{stat.change}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <SectionHeader
            title="Browse by Sector"
            icon="grid-outline"
            onSeeAll={() => router.push('/(tabs)/directory' as any)}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={styles.catContent}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.id}
                onPress={() => router.push('/(tabs)/directory' as any)}
                style={({ pressed }) => [
                  styles.catCard,
                  { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.8 : 1 },
                ]}
              >
                <View style={[styles.catIcon, { backgroundColor: colors.secondary }]}>
                  <Ionicons name={cat.icon as any} size={22} color={colors.primary} />
                </View>
                <Text style={[styles.catLabel, { color: colors.foreground }]}>{cat.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Featured Businesses */}
        <View style={styles.section}>
          <SectionHeader
            title="Premium Members"
            icon="star-outline"
            onSeeAll={() => router.push('/(tabs)/directory' as any)}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 4 }}>
            {businesses.filter((b) => b.isPremium).map((b) => (
              <BusinessCard key={b.id} business={b} horizontal />
            ))}
          </ScrollView>
        </View>

        {/* Latest News */}
        <View style={styles.section}>
          <SectionHeader
            title={t('news')}
            icon="newspaper-outline"
            onSeeAll={() => router.push('/news' as any)}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 4 }}>
            {newsItems.slice(0, 4).map((n) => (
              <NewsCard key={n.id} item={n} horizontal />
            ))}
          </ScrollView>
        </View>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <SectionHeader
            title={t('upcomingEvents')}
            icon="calendar-outline"
            onSeeAll={() => router.push('/(tabs)/events' as any)}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 4 }}>
            {events.slice(0, 3).map((e) => (
              <EventCard key={e.id} event={e} horizontal onPress={() => router.push('/(tabs)/events' as any)} />
            ))}
          </ScrollView>
        </View>

        {/* Investment Opportunities */}
        <View style={styles.section}>
          <SectionHeader
            title="Investment Opportunities"
            icon="briefcase-outline"
            onSeeAll={() => router.push('/investments' as any)}
          />
          <Pressable
            onPress={() => router.push('/investments' as any)}
            style={({ pressed }) => [
              styles.investBanner,
              { backgroundColor: colors.gold, opacity: pressed ? 0.9 : 1 },
            ]}
          >
            <View>
              <Text style={styles.investTitle}>{investments.length} Active Opportunities</Text>
              <Text style={styles.investSub}>Government projects, land, factories & JVs</Text>
            </View>
            <Ionicons name="arrow-forward-circle" size={32} color="rgba(255,255,255,0.9)" />
          </Pressable>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    paddingBottom: 10,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerLogo: {
    width: 40,
    height: 40,
  },
  greeting: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    marginBottom: 2,
  },
  chamberTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  scroll: { paddingHorizontal: 0 },
  heroBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingVertical: 24,
    marginHorizontal: 16,
    marginBottom: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  heroLeft: { flex: 1, gap: 6 },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  heroBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    lineHeight: 24,
  },
  heroSub: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
  heroRight: {
    gap: 8,
    marginLeft: 12,
    alignItems: 'center',
  },
  heroLogo: {
    width: 76,
    height: 76,
    marginBottom: 2,
  },
  heroStat: {
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 72,
  },
  heroStatNum: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
  },
  heroStatLabel: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    width: '47.5%',
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 4,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  statLabel: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  statValue: { fontSize: 15, fontFamily: 'Inter_700Bold' },
  statChange: { fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  catScroll: { marginHorizontal: -16 },
  catContent: { paddingHorizontal: 16, gap: 10 },
  catCard: {
    alignItems: 'center',
    gap: 7,
    padding: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    minWidth: 80,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catLabel: { fontSize: 11, fontFamily: 'Inter_500Medium', textAlign: 'center' },
  investBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 16,
  },
  investTitle: { color: '#fff', fontSize: 16, fontFamily: 'Inter_700Bold' },
  investSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 3 },
});
