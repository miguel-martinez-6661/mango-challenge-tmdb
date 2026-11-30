import { View } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { ScoreRing } from './ScoreRing';
import { styles } from './ScoreRing.styles';

function renderRing(percent: number) {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<ScoreRing percent={percent} />);
  });

  return renderer!.root.findByType(View);
}

describe('ScoreRing', () => {
  test.each([
    [82, styles.high, '82'],
    [40, styles.mid, '40'],
    [39, styles.low, '39'],
    [0, styles.empty, '0'],
  ])('styles %s as its score band', (percent, band, label) => {
    const ring = renderRing(percent);

    expect(ring.props.accessibilityLabel).toBe(
      `User score ${label} percent`,
    );
    expect(ring.props.style).toEqual(expect.arrayContaining([band]));
  });

  test('clamps scores outside 0 to 100', () => {
    expect(renderRing(150).props.accessibilityLabel).toBe(
      'User score 100 percent',
    );
    expect(renderRing(-4).props.accessibilityLabel).toBe(
      'User score 0 percent',
    );
  });
});
