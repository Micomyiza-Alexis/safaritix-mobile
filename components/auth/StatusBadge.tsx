import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { authColors } from '@/constants/authTheme';

export function StatusBadge({ icon }: { icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={styles.circle} accessible={false}>
      <Ionicons name={icon} size={34} color={authColors.success} />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignSelf: 'center', width: 76, height: 76, borderRadius: 38,
    backgroundColor: authColors.successSoft, alignItems: 'center', justifyContent: 'center',
  },
});
