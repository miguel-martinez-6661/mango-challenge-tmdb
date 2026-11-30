import { ActivityIndicator, Keyboard, TextInput } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import type { Movie } from '@/types/movies';
import { prefetchMovieDetails, useSearchMovies } from '@/hooks';
import { MovieSearch } from './MovieSearch';
import { SearchResultsDropdown } from './SearchResultsDropdown';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: mockNavigate }),
}));

jest.mock('@/hooks', () => ({
  useDebounce: (value: string) => value,
  useSearchMovies: jest.fn(),
  prefetchMovieDetails: jest.fn(),
}));

const mockedSearch = jest.mocked(useSearchMovies);
const mockedPrefetch = jest.mocked(prefetchMovieDetails);

const movie: Movie = {
  adult: false,
  backdrop_path: null,
  genre_ids: [],
  id: 9,
  original_language: 'en',
  original_title: 'Dune',
  overview: '',
  popularity: 1,
  poster_path: '/dune.jpg',
  release_date: '2021-10-22',
  title: 'Dune',
  video: false,
  vote_average: 8,
  vote_count: 20,
};

function searchState(
  overrides: Partial<ReturnType<typeof useSearchMovies>> = {},
) {
  return {
    data: undefined,
    isFetching: false,
    isSuccess: false,
    isError: false,
    error: null,
    ...overrides,
  } as ReturnType<typeof useSearchMovies>;
}

function renderSearch() {
  let renderer: ReactTestRenderer.ReactTestRenderer;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<MovieSearch />);
  });

  const update = () => {
    ReactTestRenderer.act(() => {
      renderer.update(<MovieSearch />);
    });
  };

  return { renderer: renderer!, update };
}

describe('MovieSearch', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockNavigate.mockReset();
    mockedPrefetch.mockReset();
    mockedSearch.mockReset();
    mockedSearch.mockReturnValue(searchState());
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('searches the trimmed term and shows a spinner while it is in flight', () => {
    const { renderer, update } = renderSearch();
    const input = renderer.root.findByType(TextInput);

    ReactTestRenderer.act(() => {
      input.props.onChangeText('  dune  ');
    });
    mockedSearch.mockReturnValue(searchState({ isFetching: true }));
    update();

    expect(mockedSearch).toHaveBeenCalledWith('dune');
    expect(renderer.root.findAllByType(ActivityIndicator)).toHaveLength(1);
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(0);
  });

  test('shows results and opens the pressed movie', () => {
    mockedSearch.mockReturnValue(
      searchState({
        data: {
          page: 1,
          results: [movie],
          total_pages: 1,
          total_results: 1,
        },
        isSuccess: true,
      }),
    );
    const { renderer } = renderSearch();
    const input = renderer.root.findByType(TextInput);
    const field = input.parent as ReactTestRenderer.ReactTestInstance;

    ReactTestRenderer.act(() => {
      input.props.onFocus();
      input.props.onChangeText('dune');
      field.props.onLayout({
        nativeEvent: { layout: { height: 52, width: 200, x: 0, y: 0 } },
      });
    });

    const dropdown = renderer.root.findByType(SearchResultsDropdown);
    ReactTestRenderer.act(() => {
      dropdown.props.onMoviePressIn(movie.id);
      dropdown.props.onMoviePress(movie.id);
    });

    expect(mockedPrefetch).toHaveBeenCalledWith(movie.id);
    expect(mockNavigate).toHaveBeenCalledWith('MovieDetails', {
      movieId: movie.id,
    });
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(0);
  });

  test('shows the search error and clears the field', () => {
    mockedSearch.mockReturnValue(
      searchState({
        isError: true,
        error: new Error('offline'),
      }),
    );
    const { renderer, update } = renderSearch();
    const input = renderer.root.findByType(TextInput);
    const field = input.parent as ReactTestRenderer.ReactTestInstance;

    ReactTestRenderer.act(() => {
      input.props.onFocus();
      input.props.onChangeText('dune');
      field.props.onLayout({
        nativeEvent: { layout: { height: 52, width: 200, x: 0, y: 0 } },
      });
    });

    expect(renderer.root.findByType(SearchResultsDropdown).props).toEqual(
      expect.objectContaining({
        isError: true,
        errorMessage: 'offline',
      }),
    );

    const clear = renderer.root.findByProps({
      accessibilityLabel: 'Clear search',
    });
    ReactTestRenderer.act(() => {
      clear.props.onPress();
    });
    update();

    expect(renderer.root.findByType(TextInput).props.value).toBe('');
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(0);
  });

  test('dismisses the dropdown from the backdrop and after blur', () => {
    const dismiss = jest
      .spyOn(Keyboard, 'dismiss')
      .mockImplementation(() => {});
    mockedSearch.mockReturnValue(
      searchState({
        data: {
          page: 1,
          results: [],
          total_pages: 0,
          total_results: 0,
        },
        isSuccess: true,
      }),
    );
    const { renderer } = renderSearch();
    const input = renderer.root.findByType(TextInput);
    const field = input.parent as ReactTestRenderer.ReactTestInstance;

    ReactTestRenderer.act(() => {
      input.props.onFocus();
      input.props.onChangeText('dune');
      field.props.onLayout({
        nativeEvent: { layout: { height: 52, width: 200, x: 0, y: 0 } },
      });
    });

    const backdrop = renderer.root.findByProps({ accessible: false });
    ReactTestRenderer.act(() => {
      backdrop?.props.onPress();
    });

    expect(dismiss).toHaveBeenCalled();
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(0);

    ReactTestRenderer.act(() => {
      input.props.onFocus();
      input.props.onChangeText('dune');
    });
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(1);

    ReactTestRenderer.act(() => {
      input.props.onBlur();
    });
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(1);

    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(renderer.root.findAllByType(SearchResultsDropdown)).toHaveLength(0);

    dismiss.mockRestore();
  });
});
