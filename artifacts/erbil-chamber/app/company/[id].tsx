import React, { useState } from 'react';
import {
  Platform, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { useChamberBusiness } from '@/lib/chamber-api';
import * as Haptics from 'expo-haptics';

const TABS = ['About', 'Products', 'Services', 'Contact'];

function getInitials(name: string): string {
  return name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

export default function CompanyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useApp();
  const [activeTab, setActiveTab] = useState('About');

  const { data: business, isLoading, isError, refetch } = useChamberBusiness(id);

  if (isLoading) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.foreground }]}>Loading company...</Text>
      </View>
    );
  }

  if (!business || isError) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Ionicons name="business-outline" size={48} color={colors.mutedForeground} />
        <Text style={[styles.notFoundText, { color: colors.foreground }]}>Company could not be loaded</Text>
        <TouchableOpacity onPress={() => refetch()}>
          <Text style={[styles.back, { color: colors.primary }]}>Try again</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.back, { color: colors.primary }]}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const fav = isFavorite(business.id);

  const handleFav = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleFavorite(business.id);
  };

  const statusColor = business.membershipStatus === 'premium'
    ? colors.gold
    : business.membershipStatus === 'active'
    ? colors.green
    : colors.red;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Floating header buttons */}
      <View style={[styles.floatingHeader, { paddingTop: topPad + 6 }]}>
        <TouchableOpacity
          style={[styles.floatBtn, { backgroundColor: 'rgba(0,0,0,0.35)' }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <View style={styles.floatRight}>
          <TouchableOpacity
            style={[styles.floatBtn, { backgroundColor: 'rgba(0,0,0,0.35)' }]}
            onPress={handleFav}
          >
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? '#EF4444' : '#fff'} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.floatBtn, { backgroundColor: 'rgba(0,0,0,0.35)' }]}>
            <Ionicons name="share-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>
        {/* Cover / Hero */}
        <View style={[styles.cover, { backgroundColor: business.colorAccent }]}>
          <View style={styles.coverPattern} />
        </View>

        {/* Sticky Tabs placeholder — profile header */}
        <View style={[styles.profileSection, { backgroundColor: colors.background }]}>
          <View style={styles.profileTop}>
            <View style={[styles.logoWrapper, { backgroundColor: colors.background }]}>
              <View style={[styles.logo, { backgroundColor: business.colorAccent }]}>
                <Text style={styles.logoText}>{getInitials(business.name)}</Text>
              </View>
              {business.isVerified && (
                <View style={[styles.verifiedBadge, { backgroundColor: colors.green }]}>
                  <Ionicons name="checkmark" size={10} color="#fff" />
                </View>
              )}
            </View>
            <View style={styles.profileActions}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.primary }]}>
                <Ionicons name="call-outline" size={16} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#25D366' }]}>
                <Ionicons name="logo-whatsapp" size={16} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.secondary }]}>
                <Ionicons name="mail-outline" size={16} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.secondary }]}>
                <Ionicons name="navigate-outline" size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.profileMeta}>
            <View style={styles.nameRow}>
              <Text style={[styles.companyName, { color: colors.foreground }]}>{business.name}</Text>
              {business.isPremium && (
                <View style={[styles.premiumTag, { backgroundColor: colors.gold + '20' }]}>
                  <Ionicons name="star" size={10} color={colors.gold} />
                  <Text style={[styles.premiumTagText, { color: colors.gold }]}>PREMIUM</Text>
                </View>
              )}
            </View>
            <Text style={[styles.companyNameAr, { color: colors.mutedForeground }]}>{business.nameAr}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Ionicons name="star" size={13} color={colors.gold} />
                <Text style={[styles.statVal, { color: colors.foreground }]}>{business.rating}</Text>
                <Text style={[styles.statSub, { color: colors.mutedForeground }]}>({business.reviewCount})</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
              <View style={styles.statItem}>
                <Ionicons name="people-outline" size={13} color={colors.mutedForeground} />
                <Text style={[styles.statVal, { color: colors.foreground }]}>{business.employees}</Text>
                <Text style={[styles.statSub, { color: colors.mutedForeground }]}>Staff</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
              <View style={styles.statItem}>
                <Ionicons name="time-outline" size={13} color={colors.mutedForeground} />
                <Text style={[styles.statVal, { color: colors.foreground }]}>{business.yearsExperience}</Text>
                <Text style={[styles.statSub, { color: colors.mutedForeground }]}>Years</Text>
              </View>
            </View>

            {/* Membership Badge */}
            <View style={[styles.membershipBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.membershipDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.membershipNum, { color: colors.foreground }]}>
                #{business.membershipNumber}
              </Text>
              <View style={[styles.membershipStatus, { backgroundColor: statusColor + '20' }]}>
                <Text style={[styles.membershipStatusText, { color: statusColor }]}>
                  {business.membershipStatus.toUpperCase()}
                </Text>
              </View>
              <Text style={[styles.membershipExp, { color: colors.mutedForeground }]}>
                Exp: {new Date(business.expiryDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </Text>
            </View>
          </View>

          {/* Tabs */}
          <View style={[styles.tabRow, { borderBottomColor: colors.border }]}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.mutedForeground }]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'About' && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>About</Text>
              <Text style={[styles.description, { color: colors.foreground }]}>{business.description}</Text>
              <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                {[
                  { label: 'Category', value: business.category, icon: 'grid-outline' },
                  { label: 'Owner', value: business.owner, icon: 'person-outline' },
                  { label: 'Member Since', value: new Date(business.memberSince).getFullYear().toString(), icon: 'calendar-outline' },
                  { label: 'Working Hours', value: business.workingHours, icon: 'time-outline' },
                  { label: 'Address', value: business.address, icon: 'location-outline' },
                ].map((info, i, arr) => (
                  <View key={info.label}>
                    <View style={styles.infoRow}>
                      <Ionicons name={info.icon as any} size={16} color={colors.primary} />
                      <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>{info.label}</Text>
                      <Text style={[styles.infoValue, { color: colors.foreground }]} numberOfLines={2}>
                        {info.value}
                      </Text>
                    </View>
                    {i < arr.length - 1 && <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />}
                  </View>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'Products' && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Products</Text>
              <View style={styles.tagWrap}>
                {business.products.map((p) => (
                  <View key={p} style={[styles.tag, { backgroundColor: colors.secondary }]}>
                    <Ionicons name="cube-outline" size={13} color={colors.primary} />
                    <Text style={[styles.tagText, { color: colors.foreground }]}>{p}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'Services' && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Services</Text>
              <View style={styles.tagWrap}>
                {business.services.map((s) => (
                  <View key={s} style={[styles.tag, { backgroundColor: colors.secondary }]}>
                    <Ionicons name="checkmark-circle-outline" size={13} color={colors.primary} />
                    <Text style={[styles.tagText, { color: colors.foreground }]}>{s}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {activeTab === 'Contact' && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Contact</Text>
              <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                {[
                  { label: 'Phone', value: business.phone, icon: 'call-outline', color: colors.primary },
                  { label: 'WhatsApp', value: business.whatsapp, icon: 'logo-whatsapp', color: '#25D366' },
                  { label: 'Email', value: business.email, icon: 'mail-outline', color: colors.primary },
                  ...(business.website ? [{ label: 'Website', value: business.website, icon: 'globe-outline', color: colors.primary }] : []),
                ].map((c, i, arr) => (
                  <View key={c.label}>
                    <TouchableOpacity style={styles.infoRow}>
                      <Ionicons name={c.icon as any} size={16} color={c.color} />
                      <Text style={[styles.infoLabel, { color: colors.mutedForeground }]}>{c.label}</Text>
                      <Text style={[styles.infoValue, styles.contactLink, { color: c.color }]} numberOfLines={1}>
                        {c.value}
                      </Text>
                    </TouchableOpacity>
                    {i < arr.length - 1 && <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />}
                  </View>
                ))}
              </View>

              <TouchableOpacity style={[styles.inquiryBtn, { backgroundColor: colors.primary }]}>
                <Ionicons name="chatbubble-ellipses-outline" size={18} color="#fff" />
                <Text style={styles.inquiryBtnText}>Send Business Inquiry</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  back: { fontSize: 15, fontFamily: 'Inter_500Medium' },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  floatBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatRight: { flexDirection: 'row', gap: 8 },
  cover: {
    height: 160,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  coverPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.15,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  profileTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: -30,
    marginBottom: 12,
  },
  logoWrapper: {
    width: 70,
    height: 70,
    borderRadius: 18,
    padding: 3,
    position: 'relative',
  },
  logo: {
    flex: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: '#fff', fontSize: 22, fontFamily: 'Inter_700Bold' },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileActions: { flexDirection: 'row', gap: 8 },
  actionBtn: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileMeta: { gap: 8, marginBottom: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  companyName: { fontSize: 20, fontFamily: 'Inter_700Bold', flex: 1 },
  premiumTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 20,
  },
  premiumTagText: { fontSize: 8, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  companyNameAr: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statVal: { fontSize: 14, fontFamily: 'Inter_700Bold' },
  statSub: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  statDivider: { width: 1, height: 14 },
  membershipBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  membershipDot: { width: 8, height: 8, borderRadius: 4 },
  membershipNum: { fontSize: 12, fontFamily: 'Inter_500Medium', flex: 1 },
  membershipStatus: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 20,
  },
  membershipStatusText: { fontSize: 9, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  membershipExp: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  tabRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  tabText: { fontSize: 13, fontFamily: 'Inter_600SemiBold' },
  tabContent: { paddingHorizontal: 16, paddingBottom: 40 },
  section: { paddingTop: 16 },
  sectionTitle: { fontSize: 16, fontFamily: 'Inter_700Bold', marginBottom: 12 },
  description: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 21, marginBottom: 16 },
  infoCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 13,
  },
  infoLabel: { fontSize: 12, fontFamily: 'Inter_400Regular', width: 90 },
  infoValue: { fontSize: 13, fontFamily: 'Inter_500Medium', flex: 1 },
  contactLink: { fontFamily: 'Inter_600SemiBold' },
  infoDivider: { height: 1, marginHorizontal: 13 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  inquiryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 14,
    marginTop: 16,
  },
  inquiryBtnText: { color: '#fff', fontSize: 15, fontFamily: 'Inter_600SemiBold' },
});
