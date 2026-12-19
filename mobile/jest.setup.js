/* global jest */
// Safe-area insets are not available in the Jest environment.
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);
