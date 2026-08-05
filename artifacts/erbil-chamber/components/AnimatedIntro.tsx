import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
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
  const titleOpacity = useSharedValue(0);
  const titleY = useSharedValue(20);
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
    titleOpacity.value = withDelay(500, withTiming(1, { duration: 520 }));
    titleY.value = withDelay(500, withTiming(0, { duration: 520, easing: Easing.out(Easing.cubic) }));
    lineWidth.value = withDelay(
      820,
      withTiming(118, { duration: 520, easing: Easing.out(Easing.cubic) }),
    );
    footerOpacity.value = withDelay(1150, withTiming(1, { duration: 500 }));

    const timer = setTimeout(onFinished, 2800);
    return () => clearTimeout(timer);
  }, [
    footerOpacity,
    lineWidth,
    logoOpacity,
    logoScale,
    onFinished,
    ringOpacity,
    ringScale,
    titleOpacity,
    titleY,
  ]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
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
        <Animated.View style={[styles.copy, titleStyle]}>
          <Text style={styles.eyebrow}>ERBIL CHAMBER</Text>
          <Text style={styles.title}>Business Hub</Text>
          <Animated.View style={[styles.goldLine, { backgroundColor: colors.gold }, lineStyle]} />
        </Animated.View>
      </View>

      <Animated.View style={[styles.footer, footerStyle]}>
        <Text style={styles.footerText}>Business  •  Networking  •  Growth</Text>
        <Text style={styles.established}>EST. 1966  ·  KURDISTAN REGION</Text>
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
  eyebrow: {
    color: 'rgba(255,255,255,0.64)',
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 38,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.7,
    marginTop: 5,
  },
  goldLine: {
    height: 2,
    borderRadius: 2,
    marginTop: 17,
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