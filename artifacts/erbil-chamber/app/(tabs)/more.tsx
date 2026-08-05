import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@/components/Icon';
import { Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { useChamberMembers } from '@/lib/chamber-api';
import * as Haptics from 'expo-haptics';

const FEATURES = [
  { id: 'membership', label: 'My Membership', icon: 'card-outline', color: '#0C2461', route: '/membership' },
  { id: 'news', label: 'News & Regs', icon: 'newspaper-outline', color: '#3B82F6', route: '/news' },
  { id: 'investments', label: 'Investments', icon: 'briefcase-outline', color: '#C9A227', route: '/investments' },
  { id: 'requests', label: 'Biz Requests', icon: 'swap-horizontal-outline', color: '#8B5CF6', route: '/requests' },
  { id: 'ai', label: 'AI Assistant', icon: 'sparkles-outline', color: '#10B981', route: '/ai-assistant' },
  { id: 'documents', label: 'Documents', icon: 'document-outline', color: '#F59E0B', route: null },
  { id: 'map', label: 'GIS Map', icon: 'map-outline', color: '#EF4444', route: null },
  { id: 'emergency', label: 'Emergency', icon: 'alert-circle-outline', color: '#DC2626', route: null },
];

const EMERGENCY_CONTACTS = [
  { label: 'Police', number: '104', icon: 'shield-outline', color: '#3B82F6' },
  { label: 'Fire', number: '115', icon: 'flame-outline', color: '#EF4444' },
  { label: 'Ambulance', number: '122', icon: 'medkit-outline', color: '#10B981' },
  { label: 'Customs', number: '+964 66 222 3344', icon: 'cube-outline', color: '#F59E0B' },
];

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'ar', label: 'العربية', flag: 'AR' },
  { code: 'ku', label: 'کوردی', flag: 'KU' },
] as const;

export default function MoreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const router = useRouter();
  const { language, setLanguage } = useApp();
  const [showEmergency, setShowEmergency] = React.useState(false);
  const { data: members = [] } = useChamberMembers();
  const member = members[0];

  const handleFeature = (route: string | null) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (route) router.push(route as any);
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.scroll,
        { paddingTop: topPad + 16, paddingBottom: Platform.OS === 'web' ? 84 + 34 : 100 },
      ]}
    >
      {/* Membership Card */}
      <View style={[styles.memberCard, { backgroundColor: colors.primary }]}>
        <View style={styles.memberLeft}>
          <View style={[styles.memberAvatar, { backgroundColor: colors.gold }]}>
            <Text style={styles.memberAvatarText}>
              {member ? member.name.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpperCase() : '--'}
            </Text>
          </View>
          <View style={styles.memberInfo}>
            <Text style={styles.memberName}>{member?.name ?? 'Loading membership...'}</Text>
            <Text style={styles.memberCompany}>{member?.company ?? ''}</Text>
            <View style={[styles.memberBadge, { backgroundColor: colors.gold }]}>
              <Ionicons name="star" size={10} color="#fff" />
              <Text style={styles.memberBadgeText}>PREMIUM MEMBER</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.memberCardBtn, { backgroundColor: 'rgba(255,255,255,0.15)' }]}
          onPress={() => router.push('/membership' as any)}
        >
          <Ionicons name="card-outline" size={16} color="#fff" />
          <Text style={styles.memberCardBtnText}>View Card</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Features Grid */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Services</Text>
        <View style={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <Pressable
              key={f.id}
              onPress={() => handleFeature(f.route)}
              style={({ pressed }) => [
                styles.featureCard,
                { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.8 : 1 },
              ]}
            >
              <View style={[styles.featureIcon, { backgroundColor: f.color + '18' }]}>
                <Ionicons name={f.icon as any} size={24} color={f.color} />
              </View>
              <Text style={[styles.featureLabel, { color: colors.foreground }]}>{f.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Language Selector */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Language</Text>
        <View style={[styles.langCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {LANGUAGE_OPTIONS.map((lang, i) => {
            const active = language === lang.code;
            return (
              <React.Fragment key={lang.code}>
                {i > 0 && <View style={[styles.langDivider, { backgroundColor: colors.border }]} />}
                <TouchableOpacity
                  style={[styles.langOption, active && { backgroundColor: colors.secondary }]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setLanguage(lang.code);
                  }}
                >
                  <View style={[styles.langFlag, { backgroundColor: active ? colors.primary : colors.muted }]}>
                    <Text style={[styles.langFlagText, { color: active ? '#fff' : colors.mutedForeground }]}>
                      {lang.flag}
                    </Text>
                  </View>
                  <Text style={[styles.langLabel, { color: active ? colors.primary : colors.foreground }]}>
                    {lang.label}
                  </Text>
                  {active && <Ionicons name="checkmark-circle" size={18} color={colors.primary} />}
                </TouchableOpacity>
              </React.Fragment>
            );
          })}
        </View>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.emergencyHeader, { backgroundColor: '#FEF2F2', borderColor: '#FEE2E2' }]}
          onPress={() => setShowEmergency((s) => !s)}
        >
          <View style={styles.emergencyLeft}>
            <Ionicons name="alert-circle" size={20} color="#DC2626" />
            <Text style={[styles.emergencyTitle, { color: '#DC2626' }]}>Emergency Contacts</Text>
          </View>
          <Ionicons name={showEmergency ? 'chevron-up' : 'chevron-down'} size={18} color="#DC2626" />
        </TouchableOpacity>
        {showEmergency && (
          <View style={[styles.emergencyList, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {EMERGENCY_CONTACTS.map((c, i) => (
              <View key={c.label}>
                {i > 0 && <View style={[styles.contactDivider, { backgroundColor: colors.border }]} />}
                <TouchableOpacity style={styles.contactRow}>
                  <View style={[styles.contactIcon, { backgroundColor: c.color + '18' }]}>
                    <Ionicons name={c.icon as any} size={18} color={c.color} />
                  </View>
                  <View style={styles.contactInfo}>
                    <Text style={[styles.contactLabel, { color: colors.foreground }]}>{c.label}</Text>
                    <Text style={[styles.contactNum, { color: colors.mutedForeground }]}>{c.number}</Text>
                  </View>
                  <View style={[styles.callBtn, { backgroundColor: c.color }]}>
                    <Ionicons name="call" size={16} color="#fff" />
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Chamber Info */}
      <View style={[styles.chamberInfo, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
        <View style={styles.chamberLogoRow}>
          <Image
            source={require('@/assets/images/chamber-seal.png')}
            style={styles.chamberLogo}
            resizeMode="contain"
          />
          <Text style={[styles.chamberName, { color: colors.primary }]}>Erbil Chamber of Commerce & Industry</Text>
        </View>
        <Text style={[styles.chamberAddress, { color: colors.mutedForeground }]}>
          Ibrahim Khalil Street, Erbil, Kurdistan Region, Iraq
        </Text>
        <View style={styles.chamberContacts}>
          <View style={styles.chamberContact}>
            <Ionicons name="call-outline" size={13} color={colors.primary} />
            <Text style={[styles.chamberContactText, { color: colors.foreground }]}>+964 66 222 1122</Text>
          </View>
          <View style={styles.chamberContact}>
            <Ionicons name="mail-outline" size={13} color={colors.primary} />
            <Text style={[styles.chamberContactText, { color: colors.foreground }]}>info@erbilchamber.com</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16, gap: 0 },
  memberCard: {
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  memberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberAvatarText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  memberInfo: { flex: 1, gap: 3 },
  memberName: { color: '#fff', fontSize: 14, fontFamily: 'Inter_700Bold' },
  memberCompany: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontFamily: 'Inter_400Regular' },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 20,
    marginTop: 2,
  },
  memberBadgeText: { color: '#fff', fontSize: 8, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  memberCardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  memberCardBtnText: { color: '#fff', fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 17, fontFamily: 'Inter_700Bold', marginBottom: 12 },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  featureCard: {
    width: '22%',
    minWidth: 72,
    flex: 1,
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  featureIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureLabel: { fontSize: 11, fontFamily: 'Inter_500Medium', textAlign: 'center' },
  langCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  langOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  langDivider: { height: 1, marginHorizontal: 14 },
  langFlag: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langFlagText: { fontSize: 11, fontFamily: 'Inter_700Bold' },
  langLabel: { flex: 1, fontSize: 15, fontFamily: 'Inter_500Medium' },
  emergencyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  emergencyLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  emergencyTitle: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  emergencyList: {
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 8,
    overflow: 'hidden',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  contactDivider: { height: 1, marginHorizontal: 14 },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: { flex: 1 },
  contactLabel: { fontSize: 14, fontFamily: 'Inter_600SemiBold' },
  contactNum: { fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 2 },
  callBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chamberInfo: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 6,
    marginBottom: 8,
  },
  chamberLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chamberLogo: {
    width: 48,
    height: 48,
  },
  chamberName: { fontSize: 14, fontFamily: 'Inter_700Bold' },
  chamberAddress: { fontSize: 12, fontFamily: 'Inter_400Regular', lineHeight: 17 },
  chamberContacts: { gap: 4, marginTop: 4 },
  chamberContact: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  chamberContactText: { fontSize: 12, fontFamily: 'Inter_400Regular' },
});
