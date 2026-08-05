import React from 'react';
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useRouter } from 'expo-router';
import { useChamberMembers } from '@/lib/chamber-api';

function QRPlaceholder({ value }: { value: string }) {
  const colors = useColors();
  // Simple QR-like grid pattern as placeholder
  return (
    <View style={[styles.qrContainer, { backgroundColor: '#fff', borderColor: colors.border }]}>
      <View style={styles.qrGrid}>
        {Array.from({ length: 7 }).map((_, row) => (
          <View key={row} style={styles.qrRow}>
            {Array.from({ length: 7 }).map((_, col) => {
              const isCorner = (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
              const isDark = isCorner || (row % 2 === col % 2) || ((row + col) % 3 === 0);
              return (
                <View
                  key={col}
                  style={[
                    styles.qrCell,
                    { backgroundColor: isDark ? '#0C2461' : 'transparent' },
                  ]}
                />
              );
            })}
          </View>
        ))}
      </View>
      <Text style={[styles.qrValue, { color: colors.mutedForeground }]}>{value}</Text>
    </View>
  );
}

export default function MembershipScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const { data: members = [], isLoading, isError, refetch } = useChamberMembers();
  const member = members[0];

  if (isLoading || isError || !member) {
    return (
      <View style={[styles.root, styles.loadingState, { backgroundColor: colors.background }]}>
        <Text style={[styles.loadingText, { color: colors.foreground }]}>
          {isLoading ? 'Loading membership...' : isError ? 'Could not load membership' : 'No membership found'}
        </Text>
        {isError && (
          <TouchableOpacity onPress={() => refetch()}>
            <Text style={{ color: colors.primary }}>Try again</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: colors.primary, fontFamily: 'Inter_500Medium' }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const expiryDate = new Date(member.expiryDate);
  const daysLeft = Math.ceil((expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const memberSince = new Date(member.memberSince);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad + 10, backgroundColor: colors.background }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Digital Membership</Text>
        <TouchableOpacity style={[styles.downloadBtn, { backgroundColor: colors.secondary }]}>
          <Ionicons name="download-outline" size={18} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]}>
        {/* Premium Digital Card */}
        <View style={[styles.digitalCard, { backgroundColor: colors.primary }]}>
          {/* Card header */}
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <Image
                source={require('@/assets/images/chamber-seal.png')}
                style={styles.cardLogo}
                resizeMode="contain"
              />
              <View>
                <Text style={styles.chamberName}>Erbil Chamber of Commerce</Text>
                <Text style={styles.chamberSub}>& Industry — Kurdistan Region</Text>
              </View>
            </View>
            <View style={[styles.goldBadge, { backgroundColor: colors.gold }]}>
              <Ionicons name="star" size={12} color="#fff" />
              <Text style={styles.goldBadgeText}>PREMIUM</Text>
            </View>
          </View>

          {/* Member Info */}
          <View style={styles.memberInfo}>
            <View style={[styles.memberAvatar, { backgroundColor: colors.gold }]}>
              <Text style={styles.memberAvatarText}>{member.name.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase()}</Text>
            </View>
            <View style={styles.memberDetails}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberCompany}>{member.company}</Text>
              <Text style={styles.memberCategory}>{member.category}</Text>
            </View>
          </View>

          {/* Membership Number */}
          <View style={[styles.memberNumRow, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
            <Text style={styles.memberNumLabel}>MEMBERSHIP NO.</Text>
            <Text style={styles.memberNum}>{member.membershipNumber}</Text>
          </View>

          {/* Card footer */}
          <View style={styles.cardFooter}>
            <View>
              <Text style={styles.footerLabel}>VALID FROM</Text>
              <Text style={styles.footerValue}>
                {memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </Text>
            </View>
            <View style={[styles.footerDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
            <View>
              <Text style={styles.footerLabel}>VALID UNTIL</Text>
              <Text style={styles.footerValue}>
                {expiryDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </Text>
            </View>
            <View style={[styles.footerDivider, { backgroundColor: 'rgba(255,255,255,0.2)' }]} />
            <View>
              <Text style={styles.footerLabel}>STATUS</Text>
              <Text style={[styles.footerValue, { color: colors.goldLight }]}>ACTIVE</Text>
            </View>
          </View>

          {/* Decorative elements */}
          <View style={[styles.cardCircle1, { backgroundColor: 'rgba(255,255,255,0.05)' }]} />
          <View style={[styles.cardCircle2, { backgroundColor: 'rgba(255,255,255,0.04)' }]} />
        </View>

        {/* QR Code Section */}
        <View style={[styles.qrSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.qrLeft}>
            <Text style={[styles.qrTitle, { color: colors.foreground }]}>Scan to Verify</Text>
            <Text style={[styles.qrSub, { color: colors.mutedForeground }]}>
              QR code verifies your membership status in real-time
            </Text>
            <View style={[styles.verifiedRow, { backgroundColor: '#D1FAE5' }]}>
              <Ionicons name="shield-checkmark" size={14} color={colors.green} />
              <Text style={[styles.verifiedText, { color: colors.green }]}>Verified Member</Text>
            </View>
          </View>
          <QRPlaceholder value={member.membershipNumber} />
        </View>

        {/* Expiry Warning */}
        {daysLeft < 60 && (
          <View style={[styles.expiryWarning, { backgroundColor: '#FEF9C3', borderColor: '#FDE68A' }]}>
            <Ionicons name="warning-outline" size={18} color="#D97706" />
            <View style={styles.expiryInfo}>
              <Text style={[styles.expiryTitle, { color: '#92400E' }]}>Renewal Due Soon</Text>
              <Text style={[styles.expirySub, { color: '#B45309' }]}>
                Your membership expires in {daysLeft} days
              </Text>
            </View>
            <TouchableOpacity style={[styles.renewBtn, { backgroundColor: '#D97706' }]}>
              <Text style={styles.renewBtnText}>Renew</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Membership Stats */}
        <View style={styles.statsSection}>
          <Text style={[styles.statsTitle, { color: colors.foreground }]}>Membership Benefits</Text>
          <View style={[styles.statsGrid, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {[
              { icon: 'search-outline', label: 'Priority Search', active: true },
              { icon: 'shield-checkmark-outline', label: 'Verified Badge', active: true },
              { icon: 'play-circle-outline', label: 'Profile Videos', active: true },
              { icon: 'images-outline', label: 'Gallery Upload', active: true },
              { icon: 'bar-chart-outline', label: 'Analytics', active: true },
              { icon: 'megaphone-outline', label: 'Promotions', active: true },
            ].map((b, i) => (
              <View key={b.label} style={[styles.benefitItem, i % 3 < 2 && { borderRightWidth: 1, borderRightColor: colors.border }]}>
                <View style={[styles.benefitIcon, { backgroundColor: b.active ? colors.primary + '15' : colors.secondary }]}>
                  <Ionicons name={b.icon as any} size={20} color={b.active ? colors.primary : colors.mutedForeground} />
                </View>
                <Text style={[styles.benefitLabel, { color: b.active ? colors.foreground : colors.mutedForeground }]}>
                  {b.label}
                </Text>
                {b.active && <Ionicons name="checkmark-circle" size={14} color={colors.green} />}
              </View>
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.primary }]}>
            <Ionicons name="share-outline" size={16} color="#fff" />
            <Text style={styles.actionBtnText}>Share Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.secondary }]}>
            <Ionicons name="document-outline" size={16} color={colors.primary} />
            <Text style={[styles.actionBtnText, { color: colors.primary }]}>Download PDF</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  loadingState: { alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_700Bold' },
  downloadBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 16, gap: 0 },
  digitalCard: {
    borderRadius: 24,
    padding: 22,
    gap: 16,
    marginBottom: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  cardLogo: {
    width: 46,
    height: 46,
  },
  chamberName: { color: '#fff', fontSize: 13, fontFamily: 'Inter_700Bold' },
  chamberSub: { color: 'rgba(255,255,255,0.65)', fontSize: 10, fontFamily: 'Inter_400Regular', marginTop: 1 },
  goldBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  goldBadgeText: { color: '#fff', fontSize: 9, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  memberInfo: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  memberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberAvatarText: { color: '#fff', fontSize: 20, fontFamily: 'Inter_700Bold' },
  memberDetails: { gap: 3 },
  memberName: { color: '#fff', fontSize: 17, fontFamily: 'Inter_700Bold' },
  memberCompany: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontFamily: 'Inter_500Medium' },
  memberCategory: { color: 'rgba(255,255,255,0.55)', fontSize: 11, fontFamily: 'Inter_400Regular' },
  memberNumRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  memberNumLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 10, fontFamily: 'Inter_600SemiBold', letterSpacing: 1 },
  memberNum: { color: '#fff', fontSize: 14, fontFamily: 'Inter_700Bold', letterSpacing: 1 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  footerDivider: { width: 1, height: 28 },
  footerLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 9, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.8, marginBottom: 3 },
  footerValue: { color: '#fff', fontSize: 13, fontFamily: 'Inter_700Bold' },
  cardCircle1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    bottom: -60,
    right: -40,
  },
  cardCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    top: -30,
    right: 40,
  },
  qrSection: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 16,
    marginBottom: 12,
  },
  qrLeft: { flex: 1, gap: 8 },
  qrTitle: { fontSize: 15, fontFamily: 'Inter_700Bold' },
  qrSub: { fontSize: 12, fontFamily: 'Inter_400Regular', lineHeight: 17 },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  verifiedText: { fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  qrContainer: {
    width: 100,
    height: 120,
    borderRadius: 12,
    borderWidth: 1,
    padding: 8,
    alignItems: 'center',
    gap: 6,
  },
  qrGrid: { gap: 2 },
  qrRow: { flexDirection: 'row', gap: 2 },
  qrCell: { width: 10, height: 10, borderRadius: 2 },
  qrValue: { fontSize: 7, fontFamily: 'Inter_400Regular', letterSpacing: 0.5, textAlign: 'center' },
  expiryWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  expiryInfo: { flex: 1 },
  expiryTitle: { fontSize: 13, fontFamily: 'Inter_700Bold' },
  expirySub: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 2 },
  renewBtn: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8 },
  renewBtnText: { color: '#fff', fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  statsSection: { marginBottom: 16 },
  statsTitle: { fontSize: 17, fontFamily: 'Inter_700Bold', marginBottom: 10 },
  statsGrid: {
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    overflow: 'hidden',
  },
  benefitItem: {
    width: '33.33%',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E8EF',
  },
  benefitIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitLabel: { fontSize: 10, fontFamily: 'Inter_500Medium', textAlign: 'center' },
  actionsRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    padding: 14,
    borderRadius: 14,
  },
  actionBtnText: { color: '#fff', fontSize: 14, fontFamily: 'Inter_600SemiBold' },
});
