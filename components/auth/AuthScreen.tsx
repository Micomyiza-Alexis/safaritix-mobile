import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { authColors, authLayout } from '@/constants/authTheme';

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  header?: ReactNode; // e.g. back link, rendered at the top of the white sheet
  tab?: 'login' | 'register'; // shows the Sign in / Create account switch
};

const TABS = [
  { key: 'login', label: 'Sign in', href: '/auth/login' },
  { key: 'register', label: 'Create account', href: '/auth/register' },
] as const;

export function AuthScreen({ title, subtitle, children, footer, header, tab }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          <LinearGradient
            colors={[authColors.primary, authColors.primaryDeep]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.hero, { paddingTop: insets.top + 20 }]}
          >
            <View style={styles.glowA} />
            <View style={styles.glowB} />
            <View style={styles.logoTile}>
              <Image
                source={require('@/assets/images/SafariTix-Logo.png')}
                style={styles.logo}
                contentFit="contain"
                accessibilityLabel="SafariTix"
              />
            </View>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </LinearGradient>

          <View style={[styles.sheet, { paddingBottom: insets.bottom + 28 }]}>
            <View style={styles.column}>
              {header}
              {tab && (
                <View style={styles.tabs} accessibilityRole="tablist">
                  {TABS.map((t) => {
                    const active = t.key === tab;
                    return (
                      <Pressable
                        key={t.key}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: active }}
                        onPress={() => !active && router.replace(t.href)}
                        style={[styles.tab, active && styles.tabActive]}
                      >
                        <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
              <View style={styles.body}>{children}</View>
              {footer}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: authColors.surface },
  scroll: { flexGrow: 1 },
  hero: { paddingHorizontal: 24, paddingBottom: 58, alignItems: 'center', overflow: 'hidden' },
  glowA: {
    position: 'absolute', right: -60, top: -40, width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  glowB: {
    position: 'absolute', left: -70, bottom: -30, width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(244,162,97,0.18)',
  },
  logoTile: {
    width: 84, height: 84, borderRadius: 24, backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  logo: { width: 62, height: 62 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' },
  subtitle: {
    marginTop: 8, fontSize: 15, lineHeight: 22, color: 'rgba(255,255,255,0.86)',
    textAlign: 'center', maxWidth: 320,
  },
  sheet: {
    flexGrow: 1, marginTop: -30, backgroundColor: authColors.surface,
    borderTopLeftRadius: authLayout.sheetRadius, borderTopRightRadius: authLayout.sheetRadius,
    paddingHorizontal: authLayout.horizontalPadding, paddingTop: 24,
  },
  column: { width: '100%', maxWidth: authLayout.maxContentWidth, alignSelf: 'center' },
  tabs: {
    flexDirection: 'row', backgroundColor: authColors.field, borderRadius: authLayout.fieldRadius,
    padding: 4, marginBottom: 4,
  },
  tab: {
    flex: 1, minHeight: authLayout.minTouch - 4, borderRadius: authLayout.fieldRadius - 4,
    alignItems: 'center', justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: authColors.surface,
    shadowColor: '#0F172A', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tabText: { fontSize: 15, fontWeight: '700', color: authColors.textMuted },
  tabTextActive: { color: authColors.text },
  body: { marginTop: 20, gap: authLayout.fieldGap },
});
