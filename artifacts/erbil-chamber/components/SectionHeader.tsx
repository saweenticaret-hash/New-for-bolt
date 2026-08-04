import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  title: string;
  onSeeAll?: () => void;
  icon?: string;
}

export function SectionHeader({ title, onSeeAll, icon }: Props) {
  const colors = useColors();
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        {icon && <Ionicons name={icon as any} size={18} color={colors.primary} />}
        <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
      </View>
      {onSeeAll && (
        <Pressable onPress={onSeeAll} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
          <View style={[styles.seeAllBtn, { backgroundColor: colors.secondary }]}>
            <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
            <Ionicons name="chevron-forward" size={12} color={colors.primary} />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 17,
    fontFamily: 'Inter_700Bold',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  seeAllText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
});
