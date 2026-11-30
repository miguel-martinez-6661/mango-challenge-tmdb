import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { EmptyList } from './EmptyList';

describe('EmptyList', () => {
  test('shows the title and message', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <EmptyList title="No movies to show" message="Try another category." />,
      );
    });

    const labels = renderer!.root
      .findAllByType(Text)
      .map(node => node.props.children);

    expect(labels).toEqual(['No movies to show', 'Try another category.']);
  });
});
