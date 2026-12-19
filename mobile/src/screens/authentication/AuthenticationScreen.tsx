import { StyleSheet, View } from 'react-native';
import { AppText, Button, Screen, StatusBadge } from '../../components';
import type { RootScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';

const steps = [
  'A new identity key pair is generated on this device.',
  'A random Public ID is derived from it — no phone number or email.',
  'The private key stays on the device, protected by the Android Keystore.',
  'Optionally, you choose a username others can look you up by.',
];

/**
 * Placeholder. Identity creation is implemented in Phase 2; this screen only
 * explains the planned flow and offers no working action.
 */
export function AuthenticationScreen(
  _props: RootScreenProps<'Authentication'>,
) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Screen
      scroll
      edges={['bottom']}
      footer={<Button label="Create identity — coming soon" disabled />}
    >
      <View style={{ gap: spacing.lg }}>
        <StatusBadge status="planned" />
        <AppText variant="title">Create your identity</AppText>
        <AppText color="textSecondary">
          Identity creation is not available in this build. Here is how it will
          work:
        </AppText>
        <View style={{ gap: spacing.md, marginTop: spacing.sm }}>
          {steps.map((step, i) => (
            <View
              key={step}
              style={[
                styles.step,
                {
                  gap: spacing.md,
                  padding: spacing.lg,
                  borderRadius: radii.md,
                  backgroundColor: colors.surface,
                },
              ]}
            >
              <AppText variant="bodyStrong" color="accent">
                {i + 1}
              </AppText>
              <AppText color="textSecondary" style={styles.stepText}>
                {step}
              </AppText>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  step: { flexDirection: 'row' },
  stepText: { flex: 1 },
});
