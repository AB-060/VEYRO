import { StyleSheet, View } from 'react-native';
import { AppText, Button, Screen, Wordmark } from '../../components';
import type { RootScreenProps } from '../../navigation/types';
import { useTheme } from '../../theme';

export function WelcomeScreen({ navigation }: RootScreenProps<'Welcome'>) {
  const { colors, radii, spacing } = useTheme();

  return (
    <Screen
      footer={
        <>
          <Button
            label="Create identity"
            onPress={() => navigation.navigate('Authentication')}
          />
          <Button
            label="Privacy settings"
            variant="secondary"
            onPress={() => navigation.navigate('PrivacySettings')}
          />
        </>
      }
    >
      <View style={[styles.body, { gap: spacing.xl }]}>
        <Wordmark />
        <AppText variant="title">
          Private messaging without a phone number.
        </AppText>
        <AppText color="textSecondary">
          VEYRO is being built so that nobody — including us — can read your
          conversations or map who you talk to.
        </AppText>
        <View
          style={{
            padding: spacing.lg,
            borderRadius: radii.md,
            backgroundColor: colors.warningSoft,
            gap: spacing.xs,
          }}
        >
          <AppText variant="overline" color="warning">
            Development build
          </AppText>
          <AppText variant="caption" color="textSecondary">
            This is an early foundation release. Messaging, encryption and Tor
            connectivity are not available yet.
          </AppText>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: 'center' },
});
