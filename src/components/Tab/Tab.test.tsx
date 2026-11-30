import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { Tab } from './Tab';

function typeName(type: unknown) {
  if (typeof type === 'string') {
    return type;
  }

  if (typeof type === 'function') {
    return type.name;
  }

  return '';
}

function tabsIn(renderer: ReactTestRenderer.ReactTestRenderer) {
  return renderer.root.findAll(
    node =>
      typeName(node.type) === 'Pressable' &&
      node.props.accessibilityRole === 'tab' &&
      typeof node.props.onPress === 'function',
  );
}

const tabs = [
  { id: 'popular', label: 'Popular' },
  { id: 'top_rated', label: 'Top rated' },
];

describe('Tab', () => {
  test('selects the first tab when none is provided', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<Tab tabs={tabs} />);
    });

    const [first, second] = tabsIn(renderer!);

    expect(first.props.accessibilityState.selected).toBe(true);
    expect(second.props.accessibilityState.selected).toBe(false);
    expect(
      renderer!.root.findAllByType(Text).map(node => node.props.children),
    ).toEqual(['Popular', 'Top rated']);
  });

  test('marks the requested tab and reports its id', () => {
    const onSelectTab = jest.fn();
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <Tab tabs={tabs} selectedTab="top_rated" onSelectTab={onSelectTab} />,
      );
    });

    const [first, second] = tabsIn(renderer!);

    expect(first.props.accessibilityState.selected).toBe(false);
    expect(second.props.accessibilityState.selected).toBe(true);

    second.props.onPress();

    expect(onSelectTab).toHaveBeenCalledWith('top_rated');
  });
});
