import type { ReactTestInstance, ReactTestRenderer } from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthenticationScreen } from '../src/screens/authentication/AuthenticationScreen';
import { OnboardingScreen } from '../src/screens/onboarding/OnboardingScreen';
import { WelcomeScreen } from '../src/screens/onboarding/WelcomeScreen';
import { PrivacySettingsScreen } from '../src/screens/privacy/PrivacySettingsScreen';
import { privacyItems } from '../src/screens/privacy/privacyItems';
import { allText, mockNavigation, render } from './testUtils';

const route = { key: 'test', name: 'test' } as any;

function withSafeArea(ui: React.ReactElement) {
  return (
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, left: 0, right: 0, bottom: 0 },
      }}
    >
      {ui}
    </SafeAreaProvider>
  );
}

describe('foundation screens', () => {
  it('onboarding shows all pages marked as planned and can be skipped', async () => {
    const navigation = mockNavigation();
    const r = await render(
      withSafeArea(<OnboardingScreen navigation={navigation} route={route} />),
    );
    const text = allText(r);
    expect(text).toContain('No phone number.');
    expect(text).toContain('Planned');
    findButton(r, 'Skip').props.onPress();
    expect(navigation.replace).toHaveBeenCalledWith('Welcome');
  });

  it('welcome links to authentication and privacy settings and labels the build', async () => {
    const navigation = mockNavigation();
    const r = await render(
      withSafeArea(<WelcomeScreen navigation={navigation} route={route} />),
    );
    expect(allText(r)).toContain('Development build');
    findButton(r, 'Create identity').props.onPress();
    findButton(r, 'Privacy settings').props.onPress();
    expect(navigation.navigate).toHaveBeenCalledWith('Authentication');
    expect(navigation.navigate).toHaveBeenCalledWith('PrivacySettings');
  });

  it('authentication is a placeholder with a disabled action', async () => {
    const r = await render(
      withSafeArea(
        <AuthenticationScreen navigation={mockNavigation()} route={route} />,
      ),
    );
    expect(allText(r)).toContain('not available in this build');
    expect(findButton(r, 'coming soon').props.disabled).toBe(true);
  });

  it('privacy settings lists every item with its status', async () => {
    const r = await render(
      withSafeArea(
        <PrivacySettingsScreen navigation={mockNavigation()} route={route} />,
      ),
    );
    const text = allText(r);
    for (const item of privacyItems) {
      expect(text).toContain(item.title);
    }
    expect(text).toContain('Planned');
  });

  it('only claims features as available that the build actually provides', () => {
    const available = privacyItems
      .filter(i => i.status === 'available')
      .map(i => i.key);
    expect(available.sort()).toEqual(['no-backup', 'no-trackers']);
  });
});

/** Outermost element with the button role whose text contains `label`. */
function findButton(r: ReactTestRenderer, label: string): ReactTestInstance {
  const match = r.root
    .findAll(n => n.props.accessibilityRole === 'button')
    .find(n => textOf(n).includes(label));
  if (!match) {
    throw new Error(`No button labelled "${label}"`);
  }
  return match;
}

function textOf(node: ReactTestInstance): string {
  return node
    .findAll(n => typeof n.props.children === 'string')
    .map(n => String(n.props.children))
    .join(' ');
}
