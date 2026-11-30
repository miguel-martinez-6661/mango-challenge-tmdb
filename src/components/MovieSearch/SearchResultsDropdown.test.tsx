import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import type { Movie } from '@/types/movies';
import { SearchResultRow } from './SearchResultRow';
import { SearchResultsDropdown } from './SearchResultsDropdown';

function movie(id: number, title: string): Movie {
  return {
    adult: false,
    backdrop_path: null,
    genre_ids: [],
    id,
    original_language: 'en',
    original_title: title,
    overview: '',
    popularity: 1,
    poster_path: null,
    release_date: '2020-01-01',
    title,
    video: false,
    vote_average: 6,
    vote_count: 10,
  };
}

describe('SearchResultsDropdown', () => {
  test('shows the error instead of results', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SearchResultsDropdown
          errorMessage="Could not search movies."
          isError
          movies={[movie(1, 'Dune')]}
          onMoviePress={jest.fn()}
          onMoviePressIn={jest.fn()}
        />,
      );
    });

    expect(renderer!.root.findByType(Text).props.children).toBe(
      'Could not search movies.',
    );
    expect(renderer!.root.findAllByType(SearchResultRow)).toHaveLength(0);
  });

  test('shows an empty message when nothing matches', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SearchResultsDropdown
          errorMessage=""
          isError={false}
          movies={[]}
          onMoviePress={jest.fn()}
          onMoviePressIn={jest.fn()}
        />,
      );
    });

    expect(renderer!.root.findByType(Text).props.children).toBe(
      'No movies found',
    );
  });

  test('opens the pressed movie', () => {
    const onMoviePress = jest.fn();
    const onMoviePressIn = jest.fn();
    let renderer: ReactTestRenderer.ReactTestRenderer;

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SearchResultsDropdown
          errorMessage=""
          isError={false}
          movies={[movie(4, 'Dune'), movie(5, 'Arrival')]}
          onMoviePress={onMoviePress}
          onMoviePressIn={onMoviePressIn}
        />,
      );
    });

    const [first] = renderer!.root.findAllByType(SearchResultRow);
    first.props.onPress();
    first.props.onPressIn();

    expect(onMoviePress).toHaveBeenCalledWith(4);
    expect(onMoviePressIn).toHaveBeenCalledWith(4);
  });
});
