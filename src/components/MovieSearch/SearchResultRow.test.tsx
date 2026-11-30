import { Image, Text, View } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import type { Movie } from '@/types/movies';
import { SearchResultRow } from './SearchResultRow';

function movie(overrides: Partial<Movie> = {}): Movie {
  return {
    adult: false,
    backdrop_path: null,
    genre_ids: [],
    id: 3,
    original_language: 'en',
    original_title: 'Arrival',
    overview: '',
    popularity: 1,
    poster_path: '/arrival.jpg',
    release_date: '2016-11-11',
    title: 'Arrival',
    video: false,
    vote_average: 7.6,
    vote_count: 100,
    ...overrides,
  };
}

describe('SearchResultRow', () => {
  test('shows the poster, title, and release year', () => {
    const onPress = jest.fn();
    const onPressIn = jest.fn();
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SearchResultRow
          movie={movie()}
          onPress={onPress}
          onPressIn={onPressIn}
        />,
      );
    });

    expect(renderer!.root.findByType(Image).props.source).toEqual({
      uri: 'https://image.tmdb.org/t/p/w92/arrival.jpg',
    });
    expect(
      renderer!.root.findAllByType(Text).map(node => node.props.children),
    ).toEqual(['Arrival', '2016']);

    const pressable = renderer!.root.findByProps({
      accessibilityRole: 'button',
    });
    pressable.props.onPress();
    pressable.props.onPressIn();

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onPressIn).toHaveBeenCalledTimes(1);
  });

  test('omits the year and poster when they are missing', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SearchResultRow
          movie={movie({ poster_path: '  ', release_date: 'soon' })}
          onPress={jest.fn()}
          onPressIn={jest.fn()}
        />,
      );
    });

    expect(renderer!.root.findAllByType(Image)).toHaveLength(0);
    expect(renderer!.root.findAllByType(View).length).toBeGreaterThan(0);
    expect(
      renderer!.root.findAllByType(Text).map(node => node.props.children),
    ).toEqual(['Arrival']);
  });
});
