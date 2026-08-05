import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useRouter } from 'expo-router';
import type { BusinessRequest } from '@/data/mockData';
import { useChamberRequests } from '@/lib/chamber-api';
import * as Haptics from 'expo-haptics';

const TYPE_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  supplier: { icon: 'cube-outline', color: '#3B82F6', label: 'Supplier Needed' },
  distributor: { icon: 'git-branch-outline', color: '#8B5CF6', label: 'Distributor Needed' },
  investor: { icon: 'trending-up-outline', color: '#C9A227', label: 'Investor Needed' },
  logistics: { icon: 'car-outline', color: '#10B981', label: 'Logistics Needed' },
  'joint-venture': { icon: 'people-outline', color: '#F59E0B', label: 'Joint Venture' },
};

function RequestCard({ item }: { item: BusinessRequest }) {
  const colors = useColors();
  const type = TYPE_CONFIG[item.type] || TYPE_CONFIG.supplier;
  const [responded, setResponded] = useState(false);

  const handleRespond = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setResponded(true);
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.cardTop}>
        <View style={[styles.typeIcon, { backgroundColor: type.color + '18' }]}>
          <Ionicons name={type.icon as any} size={20} color={type.color} />
        </View>
        <View style={styles.topRight}>
          <View style={[styles.typeBadge, { backgroundColor: type.color + '18' }]}>
            <Text style={[styles.typeText, { color: type.color }]}>{type.label}</Text>
          </View>
          {item.isUrgent && (
            <View style={styles.urgentBadge}>
              <Ionicons name="flash" size={9} color="#EF4444" />
              <Text style={styles.urgentText}>URGENT</Text>
            </View>
          )}
        </View>
      </View>

      <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
      <Text style={[styles.description, { color: colors.mutedForeground }]} numberOfLines={3}>
        {item.description}
      </Text>

      <View style={[styles.companyRow, { backgroundColor: colors.secondary }]}>
        <Ionicons name="business-outline" size={13} color={colors.primary} />
        <Text style={[styles.companyName, { color: colors.primary }]}>{item.company}</Text>
      </View>

      <View style={styles.metaRow}>
        {item.budget && (
          <View style={styles.metaItem}>
            <Ionicons name="cash-outline" size={12} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{item.budget}</Text>
          </View>
        )}
        <View style={styles.metaItem}>
          <Ionicons name="chatbubble-outline" size={12} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>{item.responses} responses</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={12} color={colors.mutedForeground} />
          <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
            {new Date(item.postedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
        </View>
      </View>

      <View style={styles.cardActions}>
        <TouchableOpacity
          style={[styles.respondBtn, { backgroundColor: responded ? colors.green : colors.primary }]}
          onPress={handleRespond}
          disabled={responded}
        >
          <Ionicons name={responded ? 'checkmark-circle' : 'send-outline'} size={14} color="#fff" />
          <Text style={styles.respondText}>{responded ? 'Response Sent' : 'Respond'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.secondary }]}>
          <Ionicons name="bookmark-outline" size={16} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function RequestsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const { data: businessRequests = [], isLoading, isError, refetch } = useChamberRequests();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={colors.foreground} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Business Requests</Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
              {businessRequests.filter((r) => r.isUrgent).length} urgent · {businessRequests.length} total
            </Text>
          </View>
          <TouchableOpacity style={[styles.postBtn, { backgroundColor: colors.primary }]}>
            <Ionicons name="add" size={18} color="#fff" />
            <Text style={styles.postBtnText}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
         data={isLoading || isError ? [] : businessRequests}
        renderItem={({ item }: { item: BusinessRequest }) => <RequestCard item={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
         ListEmptyComponent={
           <View style={styles.empty}>
             <Text style={{ color: colors.foreground }}>
               {isLoading ? 'Loading requests...' : isError ? 'Could not load requests' : 'No requests found'}
             </Text>
             {isError && <TouchableOpacity onPress={() => refetch()}><Text style={{ color: colors.primary }}>Try again</Text></TouchableOpacity>}
           </View>
         }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 12 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  headerSub: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 2 },
  postBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  postBtnText: { color: '#fff', fontSize: 13, fontFamily: 'Inter_600SemiBold' },
  list: { paddingHorizontal: 16, paddingTop: 4 },
  empty: { alignItems: 'center', gap: 8, paddingTop: 48 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12, gap: 10 },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  typeIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  topRight: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  typeText: { fontSize: 10, fontFamily: 'Inter_600SemiBold' },
  urgentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: '#FEE2E2',
  },
  urgentText: { color: '#EF4444', fontSize: 9, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  title: { fontSize: 15, fontFamily: 'Inter_700Bold', lineHeight: 21 },
  description: { fontSize: 13, fontFamily: 'Inter_400Regular', lineHeight: 19 },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  companyName: { fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  respondBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: 11,
    borderRadius: 11,
  },
  respondText: { color: '#fff', fontSize: 13, fontFamily: 'Inter_600SemiBold' },
  saveBtn: { width: 40, height: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
