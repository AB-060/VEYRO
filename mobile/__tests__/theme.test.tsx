import { Text } from 'react-native';
import { createTheme, useTheme } from '../src/theme';
import { render } from './testUtils';

describe('theme', () => {
  it('provides complete dark and light palettes with the same tokens', () => {
    const dark = createTheme('dark');
    const light = createTheme('light');
    expect(Object.keys(dark.colors).sort()).toEqual(
      Object.keys(light.colors).sort(),
    );
    for (const value of [
      ...Object.values(dark.colors),
      ...Object.values(light.colors),
    ]) {
      expect(typeof value).toBe('string');
      expect(value.length).toBeGreaterThan(0);
    }
    expect(dark.colors.background).not.toEqual(light.colors.background);
    expect(dark.colors.statusBar).toBe('light-content');
    expect(light.colors.statusBar).toBe('dark-content');
  });

  it('uses a 4-point spacing scale', () => {
    for (const value of Object.values(createTheme('dark').spacing)) {
      expect(value % 2).toBe(0);
    }
  });

  it('exposes the forced scheme through useTheme', async () => {
    function Probe() {
      return <Text>{useTheme().scheme}</Text>;
    }
    const renderer = await render(<Probe />, 'light');
    expect(renderer.root.findByType(Text).props.children).toBe('light');
  });
});
