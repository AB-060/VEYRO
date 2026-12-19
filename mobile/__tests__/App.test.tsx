import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { allText } from './testUtils';
import { SPLASH_DURATION_MS } from '../src/screens/onboarding/SplashScreen';

describe('App root', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('renders and starts on the splash screen', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });
    expect(allText(renderer)).toContain('VEYRO');
    expect(allText(renderer)).toContain('Private by design');
  });

  it('navigates from splash to onboarding', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(<App />);
    });
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(SPLASH_DURATION_MS + 50);
    });
    expect(allText(renderer)).toContain('No phone number.');
  });
});
