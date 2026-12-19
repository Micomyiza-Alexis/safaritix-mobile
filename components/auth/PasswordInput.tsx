import { forwardRef, useState } from 'react';
import { Pressable, StyleSheet, type TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthInput, type AuthInputProps } from './AuthInput';
import { authColors, authLayout } from '@/constants/authTheme';

export const PasswordInput = forwardRef<TextInput, Omit<AuthInputProps, 'right' | 'secureTextEntry'>>(
  function PasswordInput(props, ref) {
    const [visible, setVisible] = useState(false);

    return (
      <AuthInput
        ref={ref}
        icon="lock-closed-outline"
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry={!visible}
        right={
          <Pressable
            onPress={() => setVisible((v) => !v)}
            hitSlop={8}
            style={styles.toggle}
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          >
            <Ionicons
              name={visible ? 'eye-outline' : 'eye-off-outline'}
              size={21}
              color={authColors.textMuted}
            />
          </Pressable>
        }
        {...props}
      />
    );
  },
);

const styles = StyleSheet.create({
  toggle: {
    minHeight: authLayout.minTouch,
    minWidth: authLayout.minTouch - 8,
    marginRight: -8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
