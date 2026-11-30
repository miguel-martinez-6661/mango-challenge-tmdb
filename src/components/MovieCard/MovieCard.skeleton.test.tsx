import { Animated, View } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { MovieCardSkeleton } from './MovieCard.skeleton';

describe('MovieCardSkeleton', () => {
  test('renders a pulsing frame with poster and text placeholders', () => {
    const opacity = new Animated.Value(0.45);
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <MovieCardSkeleton opacity={opacity} />,
      );
    });

    const views = renderer!.root.findAllByType(View);

    expect(views[0].props.style).toEqual(
      expect.objectContaining({ opacity: 0.45 }),
    );
    expect(views).toHaveLength(4);
  });
});
