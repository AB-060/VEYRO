import type { FeatureStatus } from '../../components';

export interface OnboardingPage {
  key: string;
  overline: string;
  title: string;
  body: string;
  status: FeatureStatus;
}

/**
 * Onboarding copy. Describes VEYRO's design goals and labels each one with
 * its real status in this build — nothing here is claimed as working yet.
 */
export const onboardingPages: OnboardingPage[] = [
  {
    key: 'identity',
    overline: 'Identity',
    title: 'No phone number.\nNo email.',
    body: 'You will be identified by a random Public ID created on your device. A username is optional, and contacts are added by scanning a QR code.',
    status: 'planned',
  },
  {
    key: 'encryption',
    overline: 'Encryption',
    title: 'Readable only by\nthe people in it.',
    body: 'Messages will be end-to-end encrypted with an established, reviewed protocol. The server will relay ciphertext and never see your messages.',
    status: 'planned',
  },
  {
    key: 'network',
    overline: 'Network',
    title: 'Private all the\nway down.',
    body: 'Connections will run over integrated Tor. In strict mode, if Tor is unavailable VEYRO sends nothing rather than falling back to the open internet.',
    status: 'planned',
  },
];
