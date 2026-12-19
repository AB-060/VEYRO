import { StyleSheet, View } from 'react-native';
import { AppText, Screen, StatusBadge } from '../../components';
import type { RootScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';
import { privacyItems } from './privacyItems';

/**
 * Placeholder. Shows VEYRO's privacy features with their honest status.
 * There are no toggles yet because none of the planned features exist.
 */
export function PrivacySettingsScreen(
  _props: RootScreenProps<'PrivacySettings'>,
) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Screen scroll edges={['bottom']}>
      <View style={{ gap: spacing.md }}>
        <AppText color="textSecondary" style={{ marginBottom: spacing.sm }}>
          Settings become available as each feature is implemented and tested.
        </AppText>
        {privacyItems.map(item => (
          <View
            key={item.key}
            style={[
              styles.card,
              {
                padding: spacing.lg,
                gap: spacing.sm,
                borderRadius: radii.md,
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={[styles.row, { gap: spacing.md }]}>
              <AppText variant="bodyStrong" style={styles.flex}>
                {item.title}
              </AppText>
              <StatusBadge status={item.status} />
            </View>
            <AppText variant="caption" color="textMuted">
              {item.description}
            </AppText>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: StyleSheet.hairlineWidth },
  row: { flexDirection: 'row', alignItems: 'center' },
  flex: { flex: 1 },
});
