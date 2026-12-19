import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { color, elevation, radius } from '@/theme';

type Perk = { icon: keyof typeof Ionicons.glyphMap; title: string; text: string };

const PERKS: Perk[] = [
  { icon: 'search-outline', title: 'Real schedules and seats', text: 'Search trips and pick the seat you want.' },
  { icon: 'qr-code-outline', title: 'Ticket on your phone', text: 'Show your QR code when you board.' },
  { icon: 'navigate-outline', title: 'Follow your trip', text: 'Track eligible trips when GPS is available.' },
];

export default function Index() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [enter] = useState(() => new Animated.Value(0));
  const [bus] = useState(() => new Animated.Value(0));

  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled) return;
      if (reduce) {
        enter.setValue(1);
        bus.setValue(0.55);
        return;
      }
      Animated.timing(enter, { toValue: 1, duration: 650, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(bus, { toValue: 1, duration: 5200, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
          Animated.timing(bus, { toValue: 0, duration: 0, useNativeDriver: false }),
        ]),
      );
      loop.start();
    });
    return () => {
      cancelled = true;
      loop?.stop();
    };
  }, [enter, bus]);

  const busLeft = bus.interpolate({ inputRange: [0, 1], outputRange: ['0%', '92%'] });

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
        overScrollMode="never"
      >
        <LinearGradient
          colors={[color.brand, color.brandDeep]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.hero, { paddingTop: insets.top + 18 }]}
        >
          <View style={styles.glowA} />
          <View style={styles.glowB} />

          <View style={styles.brandRow}>
            <View style={styles.logoTile}>
              <Image source={require('../assets/images/SafariTix-Logo.png')} style={styles.logo} contentFit="contain" accessibilityLabel="SafariTix" />
            </View>
            <Text style={styles.brandName}>SafariTix</Text>
          </View>

          <Text style={styles.eyebrow}>BUS TICKETS, SIMPLIFIED</Text>
          <Text style={styles.title} accessibilityRole="header">Your journey{'\n'}starts here.</Text>
          <Text style={styles.subtitle}>Book reliable bus trips, keep your ticket on your phone, and follow your journey from one app.</Text>

          <Animated.View
            style={[
              styles.ticket,
              { opacity: enter, transform: [{ translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [28, 0] }) }] },
            ]}
            accessible
            accessibilityLabel="Sample ticket from Kigali to Huye"
          >
            <View style={styles.ticketTop}>
              <View>
                <Text style={styles.city}>Kigali</Text>
                <Text style={styles.time}>07:30</Text>
              </View>
              <View style={styles.trackWrap}>
                <View style={styles.trackLine} />
                <Animated.View style={[styles.busDot, { left: busLeft }]}>
                  <Ionicons name="bus" size={13} color="#FFFFFF" />
                </Animated.View>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.city}>Huye</Text>
                <Text style={styles.time}>10:15</Text>
              </View>
            </View>
            <View style={styles.dash} />
            <View style={styles.ticketBottom}>
              <View style={styles.pill}>
                <Ionicons name="checkmark-circle" size={14} color={color.ok} />
                <Text style={styles.pillText}>Confirmed</Text>
              </View>
              <Text style={styles.seat}>Seat 12A</Text>
              <Ionicons name="qr-code" size={30} color={color.ink} />
            </View>
          </Animated.View>
        </LinearGradient>

        <View style={[styles.bottom, { paddingBottom: insets.bottom + 20 }]}>
          <View style={styles.perks}>
            {PERKS.map((p) => (
              <View key={p.title} style={styles.perk}>
                <View style={styles.perkIcon}>
                  <Ionicons name={p.icon} size={20} color={color.brand} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.perkTitle}>{p.title}</Text>
                  <Text style={styles.perkText}>{p.text}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={() => router.push('/auth/register')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.primary, pressed && { backgroundColor: color.brandDeep }]}
            >
              <Text style={styles.primaryText}>Get started</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </Pressable>
            <Pressable
              onPress={() => router.push('/auth/login')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.secondary, pressed && { backgroundColor: color.brandSoft }]}
            >
              <Text style={styles.secondaryText}>I already have an account</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.white },
  scroll: { flexGrow: 1 },
  hero: { paddingHorizontal: 24, paddingBottom: 118, borderBottomLeftRadius: 34, borderBottomRightRadius: 34 },
  glowA: { position: 'absolute', right: -70, top: -40, width: 240, height: 240, borderRadius: 120, backgroundColor: 'rgba(255,255,255,0.07)' },
  glowB: { position: 'absolute', left: -80, bottom: 30, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(244,162,97,0.16)' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 26 },
  logoTile: { width: 52, height: 52, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  logo: { width: 40, height: 40 },
  brandName: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  eyebrow: { color: color.sun, fontSize: 12, fontWeight: '800', letterSpacing: 1.6 },
  title: { color: '#FFFFFF', fontSize: 38, lineHeight: 44, fontWeight: '900', letterSpacing: -0.8, marginTop: 8 },
  subtitle: { color: 'rgba(255,255,255,0.86)', fontSize: 16, lineHeight: 24, marginTop: 12, maxWidth: 340 },
  ticket: {
    position: 'absolute', left: 24, right: 24, bottom: -64,
    backgroundColor: '#FFFFFF', borderRadius: radius.lg, padding: 18, maxWidth: 520, alignSelf: 'center', width: '100%',
    ...elevation.float,
  },
  ticketTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  city: { color: color.ink, fontSize: 19, fontWeight: '800' },
  time: { color: color.muted, fontSize: 13, fontWeight: '600', marginTop: 2 },
  trackWrap: { flex: 1, height: 28, justifyContent: 'center' },
  trackLine: { height: 3, borderRadius: 2, backgroundColor: color.brandMid },
  busDot: { position: 'absolute', width: 26, height: 26, borderRadius: 13, backgroundColor: color.brand, alignItems: 'center', justifyContent: 'center' },
  dash: { height: 1, marginVertical: 14, borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: color.line },
  ticketBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: color.okSoft, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5 },
  pillText: { color: color.ok, fontSize: 12.5, fontWeight: '800' },
  seat: { color: color.ink, fontSize: 15, fontWeight: '800' },
  bottom: { flex: 1, paddingHorizontal: 24, paddingTop: 96, justifyContent: 'space-between', gap: 24, width: '100%', maxWidth: 520, alignSelf: 'center' },
  perks: { gap: 16 },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  perkIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: color.brandSoft, alignItems: 'center', justifyContent: 'center' },
  perkTitle: { color: color.ink, fontSize: 15, fontWeight: '800' },
  perkText: { color: color.sub, fontSize: 13.5, lineHeight: 19, marginTop: 1 },
  actions: { gap: 12 },
  primary: { minHeight: 56, borderRadius: 28, backgroundColor: color.brand, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', ...elevation.brand },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  secondary: { minHeight: 54, borderRadius: 27, borderWidth: 1.5, borderColor: color.brandMid, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: color.brand, fontSize: 15.5, fontWeight: '800' },
});
