import { StyleSheet, Text, View } from 'react-native';
import { authColors } from '@/constants/authTheme';

const LABELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
const COLORS = [authColors.error, authColors.error, authColors.warning, authColors.success, authColors.success];

export function StrengthMeter({ password }: { password: string }) {
  if (!password) return null;
  const score =
    (password.length >= 8 ? 1 : 0) +
    (/[a-z]/.test(password) && /[A-Z]/.test(password) ? 1 : 0) +
    (/\d/.test(password) ? 1 : 0) +
    (/[^A-Za-z0-9]/.test(password) ? 1 : 0);

  return (
    <View style={styles.wrap} accessibilityLabel={`Password strength: ${LABELS[score]}`}>
      <View style={styles.bars}>
        {[1, 2, 3, 4].map((i) => (
          <View key={i} style={[styles.bar, { backgroundColor: i <= score ? COLORS[score] : '#E2E8F0' }]} />
        ))}
      </View>
      <Text style={[styles.label, { color: COLORS[score] }]}>{LABELS[score]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8 },
  bars: { flexDirection: 'row', gap: 6 },
  bar: { flex: 1, height: 4, borderRadius: 2 },
  label: { marginTop: 6, fontSize: 12.5, fontWeight: '700' },
});
