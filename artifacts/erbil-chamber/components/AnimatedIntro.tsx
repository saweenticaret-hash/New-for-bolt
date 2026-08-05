import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

type AnimatedIntroProps = {
  onFinished: () => void;
};

export function AnimatedIntro({ onFinished }: AnimatedIntroProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const logoScale = useSharedValue(0.72);
  const logoOpacity = useSharedValue(0);
  const ringScale = useSharedValue(0.62);
  const ringOpacity = useSharedValue(0.8);
  const kurdishOpacity = useSharedValue(0);
  const kurdishY = useSharedValue(20);
  const arabicOpacity = useSharedValue(0);
  const arabicY = useSharedValue(20);
  const englishOpacity = useSharedValue(0);
  const englishY = useSharedValue(20);
  const lineWidth = useSharedValue(0);
  const footerOpacity = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) });
    logoScale.value = withSequence(
      withSpring(1.04, { damping: 12, stiffness: 120 }),
      withTiming(1, { duration: 280, easing: Easing.out(Easing.cubic) }),
    );
    ringScale.value = withDelay(
      120,
      withTiming(1.25, { duration: 1600, easing: Easing.out(Easing.cubic) }),
    );
    ringOpacity.value = withDelay(
      500,
      withTiming(0, { duration: 1100, easing: Easing.in(Easing.cubic) }),
    );
    kurdishOpacity.value = withDelay(
      650,
      withSequence(
        withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) }),
        withDelay(480, withTiming(0, { duration: 340, easing: Easing.in(Easing.cubic) })),
      ),
    );
    kurdishY.value = withDelay(650, withTiming(0, { duration: 420, easing: Easing.out(Easing.cubic) }));
    arabicOpacity.value = withDelay(
      1740,
      withSequence(
        withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) }),
        withDelay(480, withTiming(0, { duration: 340, easing: Easing.in(Easing.cubic) })),
      ),
    );
    arabicY.value = withDelay(1740, withTiming(0, { duration: 420, easing: Easing.out(Easing.cubic) }));
    englishOpacity.value = withDelay(2830, withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
    englishY.value = withDelay(2830, withTiming(0, { duration: 520, easing: Easing.out(Easing.cubic) }));
    lineWidth.value = withDelay(
      3300,
      withTiming(118, { duration: 520, easing: Easing.out(Easing.cubic) }),
    );
    footerOpacity.value = withDelay(3650, withTiming(1, { duration: 500 }));

    const timer = setTimeout(onFinished, 4800);
    return () => clearTimeout(timer);
  }, [
    footerOpacity,
    lineWidth,
    logoOpacity,
    logoScale,
    onFinished,
    ringOpacity,
    ringScale,
    kurdishOpacity,
    kurdishY,
    arabicOpacity,
    arabicY,
    englishOpacity,
    englishY,
  ]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const kurdishStyle = useAnimatedStyle(() => ({
    opacity: kurdishOpacity.value,
    transform: [{ translateY: kurdishY.value }],
  }));

  const arabicStyle = useAnimatedStyle(() => ({
    opacity: arabicOpacity.value,
    transform: [{ translateY: arabicY.value }],
  }));

  const englishStyle = useAnimatedStyle(() => ({
    opacity: englishOpacity.value,
    transform: [{ translateY: englishY.value }],
  }));

  const lineStyle = useAnimatedStyle(() => ({
    width: lineWidth.value,
  }));

  const footerStyle = useAnimatedStyle(() => ({
    opacity: footerOpacity.value,
  }));

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.navyDark,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <View style={styles.centerStage}>
        <Animated.View style={[styles.ring, { borderColor: colors.gold }, ringStyle]} />
        <Animated.View style={[styles.ring, styles.ringSecondary, { borderColor: colors.goldLight }, ringStyle]} />
        <Animated.Image
          source={require('@/assets/images/chamber-seal.png')}
          resizeMode="contain"
          style={[styles.logo, logoStyle]}
        />
        <View style={styles.copy}>
          <Animated.Text style={[styles.title, styles.kurdishTitle, kurdishStyle]}>
            ناوەندی بازرگانی هەولێر
          </Animated.Text>
          <Animated.Text style={[styles.title, styles.arabicTitle, arabicStyle]}>
            مركز أعمال أربيل
          </Animated.Text>
          <Animated.Text style={[styles.title, styles.englishTitle, englishStyle]}>
            Erbil Business Hub
          </Animated.Text>
          <Animated.View style={[styles.goldLine, { backgroundColor: colors.gold }, lineStyle]} />
        </View>
      </View>

      <Animated.View style={[styles.footer, footerStyle]}>
        <Text style={styles.footerText}>ECCI  •  EST. 1966</Text>
        <Text style={styles.established}>ERBIL CHAMBER OF COMMERCE &amp; INDUSTRY</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  centerStage: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 1,
  },
  ringSecondary: {
    width: 292,
    height: 292,
    borderRadius: 146,
    borderWidth: 1,
    opacity: 0.45,
  },
  logo: {
    width: 178,
    height: 178,
  },
  copy: {
    alignItems: 'center',
    marginTop: 26,
  },
  title: {
    position: 'absolute',
    width: 330,
    color: '#FFFFFF',
    fontSize: 27,
    lineHeight: 38,
    textAlign: 'center',
    top: 0,
  },
  kurdishTitle: {
    fontSize: 25,
    fontFamily: Platform.select({ android: 'sans-serif', ios: 'System', default: undefined }),
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  arabicTitle: {
    fontSize: 28,
    fontFamily: Platform.select({ android: 'sans-serif', ios: 'System', default: undefined }),
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  englishTitle: {
    fontFamily: 'Inter_700Bold',
  },
  goldLine: {
    height: 2,
    borderRadius: 2,
    marginTop: 68,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 26,
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.3,
  },
  established: {
    color: 'rgba(255,255,255,0.48)',
    fontSize: 9,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 1.4,
    marginTop: 9,
  },
});