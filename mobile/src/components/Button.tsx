import { Pressable, StyleSheet, type PressableProps } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

export interface ButtonProps
  extends Omit<PressableProps, 'children' | 'style'> {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function Button({
  label,
  variant = 'primary',
  disabled,
  ...rest
}: ButtonProps) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      {...rest}
      style={({ pressed }) => [
        styles.base,
        {
          borderRadius: radii.lg,
          paddingVertical: spacing.lg,
          paddingHorizontal: spacing.xl,
        },
        variant === 'primary' && {
          backgroundColor: pressed ? colors.accentPressed : colors.accent,
        },
        variant === 'secondary' && {
          backgroundColor: pressed ? colors.surfaceElevated : colors.surface,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: colors.border,
        },
        variant === 'ghost' &&
          pressed && { backgroundColor: colors.accentSoft },
        disabled && styles.disabled,
      ]}
    >
      <AppText
        variant="bodyStrong"
        align="center"
        color={
          variant === 'primary'
            ? 'onAccent'
            : variant === 'ghost'
            ? 'accent'
            : 'textPrimary'
        }
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', minHeight: 52 },
  disabled: { opacity: 0.45 },
});
