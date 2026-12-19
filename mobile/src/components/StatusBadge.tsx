import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

export type FeatureStatus = 'planned' | 'available';

/**
 * Honest feature labelling. Every security or privacy feature shown in the
 * UI must carry its real status for the current build.
 */
export function StatusBadge({ status }: { status: FeatureStatus }) {
  const { colors, radii, spacing } = useTheme();
  const planned = status === 'planned';

  return (
    <View
      style={[
        styles.badge,
        {
          borderRadius: radii.pill,
          paddingHorizontal: spacing.sm,
          paddingVertical: spacing.xxs,
          backgroundColor: planned ? colors.warningSoft : colors.accentSoft,
        },
      ]}
    >
      <AppText variant="overline" color={planned ? 'warning' : 'accent'}>
        {planned ? 'Planned' : 'Available'}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start' },
});
