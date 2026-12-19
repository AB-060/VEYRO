import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';

/** Text-based VEYRO wordmark with a simple geometric mark. */
export function Wordmark({ size = 'large' }: { size?: 'large' | 'small' }) {
  const { colors, radii, spacing } = useTheme();
  const markSize = size === 'large' ? 72 : 40;

  return (
    <View
      style={[styles.row, { gap: spacing.lg }]}
      accessible
      accessibilityLabel="VEYRO"
    >
      <View
        style={[
          styles.mark,
          {
            width: markSize,
            height: markSize,
            borderRadius: size === 'large' ? radii.xl : radii.md,
            borderColor: colors.accent,
            backgroundColor: colors.accentSoft,
          },
        ]}
      >
        <View
          style={{
            width: markSize * 0.28,
            height: markSize * 0.28,
            borderRadius: radii.pill,
            backgroundColor: colors.accent,
          }}
        />
      </View>
      <AppText
        variant={size === 'large' ? 'display' : 'title'}
        style={styles.letters}
      >
        VEYRO
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  mark: { alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  letters: { letterSpacing: 6 },
});
