import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { LoadError } from './LoadError';

function labels(renderer: ReactTestRenderer.ReactTestRenderer) {
  return renderer.root.findAllByType(Text).map(node => node.props.children);
}

describe('LoadError', () => {
  test('shows the default message without a retry action', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<LoadError />);
    });

    expect(labels(renderer!)).toEqual([
      'Could not load movies',
      'Something went wrong.',
    ]);
    expect(
      renderer!.root.findAll(node => node.props.accessibilityRole === 'button'),
    ).toHaveLength(0);
  });

  test('retries when the button is pressed', () => {
    const onRetry = jest.fn();
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <LoadError message="Network request failed" onRetry={onRetry} />,
      );
    });

    expect(labels(renderer!)).toContain('Network request failed');
    renderer!.root
      .findByProps({ accessibilityRole: 'button' })
      .props.onPress();

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
