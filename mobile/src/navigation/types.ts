import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/** Every route in the root stack and its parameters. */
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Welcome: undefined;
  Authentication: undefined;
  PrivacySettings: undefined;
};

export type RootScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
