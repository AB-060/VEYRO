import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Screen, Wordmark } from '../../components';
import type { RootScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';

export const SPLASH_DURATION_MS = 1200;

export function SplashScreen({ navigation }: RootScreenProps<'Splash'>) {
  const { spacing } = useTheme();

  useEffect(() => {
    const timer = setTimeout(
      () => navigation.replace('Onboarding'),
      SPLASH_DURATION_MS,
    );
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <Screen>
      <View style={[styles.center, { gap: spacing.lg }]}>
        <Wordmark />
        <AppText variant="caption" color="textMuted">
          Private by design
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
