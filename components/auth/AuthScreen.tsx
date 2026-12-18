import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { authColors, authLayout } from '@/constants/authTheme';

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  header?: ReactNode;
  mode?: 'login' | 'signup';
  onModeChange?: (mode: 'login' | 'signup') => void;
};

const stars = [
  { left: '8%', top: 35, size: 3 }, { left: '19%', top: 76, size: 2 },
  { left: '34%', top: 24, size: 2 }, { left: '49%', top: 66, size: 3 },
  { left: '66%', top: 32, size: 2 }, { left: '83%', top: 72, size: 3 },
  { left: '92%', top: 25, size: 2 }, { left: '12%', top: 142, size: 2 },
  { left: '76%', top: 132, size: 2 }, { left: '40%', top: 154, size: 2 },
] as const;

export function AuthScreen({
  title,
  subtitle,
  children,
  footer,
  header,
  mode,
  onModeChange,
}: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            {stars.map((star, index) => (
              <View
                key={index}
                pointerEvents="none"
                style={[
                  styles.star,
                  { left: star.left, top: star.top, width: star.size, height: star.size },
                ]}
              />
            ))}
            {header}
            <Text style={styles.brand}>SafariTix</Text>
            <Text style={styles.title} accessibilityRole="header">{title}</Text>
            {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>

          <View style={styles.panel}>
            {mode && onModeChange ? (
              <View style={styles.tabs}>
                <Text
                  onPress={() => onModeChange('login')}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: mode === 'login' }}
                  style={[styles.tab, mode === 'login' && styles.activeTab]}
                >
                  Log In
                </Text>
                <Text
                  onPress={() => onModeChange('signup')}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: mode === 'signup' }}
                  style={[styles.tab, mode === 'signup' && styles.activeTab]}
                >
                  Sign up
                </Text>
              </View>
            ) : null}
            <View style={styles.body}>{children}</View>
            {footer}
          </View>
          <Text style={styles.bottomNote}>Your journey, made easier.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: authColors.hero },
  scroll: { flexGrow: 1, paddingBottom: 18 },
  hero: {
    minHeight: 258,
    paddingHorizontal: authLayout.horizontalPadding + 4,
    paddingTop: 28,
    paddingBottom: 72,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: authColors.hero,
    overflow: 'hidden',
  },
  star: {
    position: 'absolute',
    borderRadius: 10,
    backgroundColor: '#B8DDE0',
    opacity: 0.55,
  },
  brand: {
    color: '#E9F5F5',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginTop: 8,
    marginBottom: 25,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  subtitle: {
    color: '#D2E5E7',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 7,
    maxWidth: 310,
  },
  panel: {
    width: '100%',
    maxWidth: authLayout.maxContentWidth,
    alignSelf: 'center',
    marginTop: -38,
    paddingHorizontal: authLayout.horizontalPadding,
    paddingTop: 17,
    paddingBottom: 24,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    backgroundColor: authColors.surface,
    minHeight: 390,
  },
  tabs: {
    minHeight: 48,
    padding: 4,
    borderRadius: 28,
    backgroundColor: '#F3F5F5',
    flexDirection: 'row',
    marginBottom: 25,
  },
  tab: {
    flex: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
    borderRadius: 24,
    color: '#657176',
    fontSize: 14,
    paddingVertical: 11,
    fontWeight: '500',
  },
  activeTab: {
    backgroundColor: '#FFFFFF',
    color: '#172327',
    fontWeight: '700',
    elevation: 1,
  },
  body: { gap: authLayout.fieldGap },
  bottomNote: {
    color: '#C5DFE1',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 15,
    marginBottom: 8,
  },
});
