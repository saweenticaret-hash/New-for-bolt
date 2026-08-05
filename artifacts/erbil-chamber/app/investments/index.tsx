import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useRouter } from 'expo-router';
import type { Investment } from '@/data/mockData';
import { useChamberInvestments } from '@/lib/chamber-api';
import * as Haptics from 'expo-haptics';

const TYPE_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  government: { icon: 'business-outline', color: '#0C2461', label: 'Government' },
  private: { icon: 'briefcase-outline', color: '#3B82F6', label: 'Private' },
  land: { icon: 'map-outline', color: '#10B981', label: 'Land' },
  factory: { icon: 'cog-outline', color: '#F59E0B', label: 'Factory' },
  'joint-venture': { icon: 'people-outline', color: '#8B5CF6', label: 'Joint Venture' },
  tender: { icon: 'document-text-outline', color: '#EF4444', label: 'Tender' },
};

function InvestmentCard({ item }: { item: Investment }) {
  const colors = useColors();
  const type = TYPE_CONFIG[item.type] || TYPE_CONFIG.private;
  const [interested, setInterested] = useState(false);

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.typeIcon, { backgroundColor: type.color + '18' }]}>
          <Ionicons name={type.icon as any} size={20} color={type.color} />
        </View>
        <View style={styles.cardMeta}>
          <View style={[styles.typeBadge, { backgroundColor: type.color + '18' }]}>
            <Text style={[styles.typeText, { color: type.color }]}>{type.label}</Text>
          </View>
          <View style={[styles.sectorBadge, { backgroundColor: colors.secondary }]}>
            <Text style={[styles.sectorText, { color: colors.primary }]}>{item.sector}</Text>
          </View>
        </View>
        <View style={[styles.valueBadge, { backgroundColor: colors.primary + '12' }]}>
          <Text style={[styles.valueText, { color: colors.primary }]}>{item.value}</Text>
        </View>
      </View>

      <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
      <Text style={[styles.description, { color: colors.mutedForeground }]} numberOfLines={3}>
        {item.description}
      </Text>

      <View style={styles.cardFooter}>
        <View style={styles.cardFooterLeft}>
          <View style={styles.footerItem}>
            <Ionicons name="location-outline" size={12} color={colors.mutedForeground} />
            <Text style={[styles.footerText, { color: colors.mutedForeground }]}>{item.location}</Text>
          </View>
          {item.deadline !== 'Open' && (
            <View style={styles.footerItem}>
              <Ionicons name="calendar-outline" size={12} color={colors.mutedForeground} />
              <Text style={[styles.footerText, { color: colors.mutedForeground }]}>Deadline: {new Date(item.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Text>
            </View>
          )}
        </View>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            setInterested((s) => !s);
          }}
          style={({ pressed }) => [
            styles.interestedBtn,
            {
              backgroundColor: interested ? colors.green : colors.primary,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Ionicons name={interested ? 'checkmark-circle' : 'hand-right-outline'} size={14} color="#fff" />
          <Text style={styles.interestedText}>{interested ? 'Interested!' : 'Interested'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function InvestmentsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const { data: investments = [], isLoading, isError, refetch } = useChamberInvestments();

  const totalValue = '$580M+';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.title2, { color: colors.foreground }]}>Investment Opportunities</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]}
      >
        {/* Stats Banner */}
        <View style={[styles.statsBanner, { backgroundColor: colors.primary }]}>
          <View style={styles.statsBannerItem}>
            <Text style={styles.statsBannerNum}>{investments.length}</Text>
            <Text style={styles.statsBannerLabel}>Active Opportunities</Text>
          </View>
          <View style={[styles.statsBannerDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
          <View style={styles.statsBannerItem}>
            <Text style={styles.statsBannerNum}>{totalValue}</Text>
            <Text style={styles.statsBannerLabel}>Total Value</Text>
          </View>
          <View style={[styles.statsBannerDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
          <View style={styles.statsBannerItem}>
            <Text style={styles.statsBannerNum}>4</Text>
            <Text style={styles.statsBannerLabel}>Sectors</Text>
          </View>
        </View>

        {isLoading || isError ? (
          <View style={styles.state}>
            <Text style={{ color: colors.foreground }}>
              {isLoading ? 'Loading opportunities...' : 'Could not load opportunities'}
            </Text>
            {isError && <TouchableOpacity onPress={() => refetch()}><Text style={{ color: colors.primary }}>Try again</Text></TouchableOpacity>}
          </View>
        ) : investments.map((inv) => (
          <InvestmentCard key={inv.id} item={inv} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backBtn: { padding: 4 },
  title2: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  scroll: { paddingHorizontal: 16, paddingTop: 8 },
  state: { alignItems: 'center', gap: 8, paddingVertical: 32 },
  statsBanner: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  statsBannerItem: { flex: 1, alignItems: 'center', gap: 3 },
  statsBannerNum: { color: '#fff', fontSize: 18, fontFamily: 'Inter_700Bold' },
  statsBannerLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontFamily: 'Inter_400Regular', textAlign: 'center' },
  statsBannerDivider: { width: 1, marginHorizontal: 4 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    gap: 10,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMeta: { flex: 1, gap: 5 },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeText: { fontSize: 10, fontFamily: 'Inter_600SemiBold' },
  sectorBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sectorText: { fontSize: 10, fontFamily: 'Inter_500Medium' },
  valueBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  valueText: { fontSize: 13, fontFamily: 'Inter_700Bold' },
  title: { fontSize: 15, fontFamily: 'Inter_700Bold', lineHeight: 21 },
  description: { fontSize: 13, fontFamily: 'Inter_400Regular', lineHeight: 19 },
  cardFooter: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 },
  cardFooterLeft: { flex: 1, gap: 4 },
  footerItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  footerText: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  interestedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  interestedText: { color: '#fff', fontSize: 12, fontFamily: 'Inter_600SemiBold' },
});
