import type { ReactNode } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

export interface ScreenProps {
  children: ReactNode;
  /** Wrap content in a ScrollView (long or placeholder content). */
  scroll?: boolean;
  /** Content pinned to the bottom, outside the scroll area (actions). */
  footer?: ReactNode;
  edges?: Edge[];
}

/** Standard screen frame: safe area, background, horizontal padding. */
export function Screen({
  children,
  scroll,
  footer,
  edges = ['top', 'bottom'],
}: ScreenProps) {
  const { colors, spacing } = useTheme();
  const padding = {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  };

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      <StatusBar barStyle={colors.statusBar} />
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.grow, padding]}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.root, padding]}>{children}</View>
      )}
      {footer ? (
        <View
          style={{
            paddingHorizontal: spacing.xl,
            paddingBottom: spacing.lg,
            gap: spacing.md,
          }}
        >
          {footer}
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  grow: { flexGrow: 1 },
});
