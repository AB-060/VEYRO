import type { FeatureStatus } from '../../components';

export interface PrivacyItem {
  key: string;
  title: string;
  description: string;
  status: FeatureStatus;
}

/**
 * Privacy features and their real status in this build. Update the status
 * only when a feature is implemented AND tested.
 */
export const privacyItems: PrivacyItem[] = [
  {
    key: 'no-trackers',
    title: 'No analytics or ad trackers',
    description:
      'This build contains no analytics, advertising or tracking SDKs.',
    status: 'available',
  },
  {
    key: 'no-backup',
    title: 'Excluded from Android backups',
    description:
      'App data is excluded from cloud backup and device-to-device transfer.',
    status: 'available',
  },
  {
    key: 'e2ee',
    title: 'End-to-end encryption',
    description:
      'Messages encrypted on your device with an established protocol.',
    status: 'planned',
  },
  {
    key: 'tor',
    title: 'Tor connectivity (strict mode)',
    description: 'All traffic over Tor; nothing is sent if Tor is unavailable.',
    status: 'planned',
  },
  {
    key: 'storage',
    title: 'Encrypted local storage',
    description:
      'Messages stored in an encrypted database keyed by the Android Keystore.',
    status: 'planned',
  },
  {
    key: 'screen',
    title: 'Screen security',
    description: 'Block screenshots and hide content in the recent-apps view.',
    status: 'planned',
  },
];
