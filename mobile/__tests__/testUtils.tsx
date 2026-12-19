import type { ReactElement } from 'react';
import ReactTestRenderer, {
  type ReactTestRenderer as Renderer,
} from 'react-test-renderer';
import { Text } from 'react-native';
import { ThemeProvider, type ColorSchemeName } from '../src/theme';

export async function render(
  ui: ReactElement,
  scheme: ColorSchemeName = 'dark',
): Promise<Renderer> {
  let renderer!: Renderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <ThemeProvider scheme={scheme}>{ui}</ThemeProvider>,
    );
  });
  return renderer;
}

/** All rendered text, flattened, for simple content assertions. */
export function allText(renderer: Renderer): string {
  return renderer.root
    .findAllByType(Text)
    .map(node => flatten(node.props.children))
    .join(' ');
}

function flatten(children: unknown): string {
  if (children == null || typeof children === 'boolean') return '';
  if (Array.isArray(children)) return children.map(flatten).join('');
  return String(children);
}

/** Minimal navigation prop for rendering screens in isolation. */
export function mockNavigation() {
  return {
    navigate: jest.fn(),
    replace: jest.fn(),
    goBack: jest.fn(),
  } as any;
}
