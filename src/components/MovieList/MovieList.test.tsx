import React from 'react';
import { FlatList } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import type { Movie } from '@/types/movies';
import { movieCardRowHeight } from '../MovieCard/MovieCard.styles';
import { MovieCardSkeleton } from '../MovieCard/MovieCard.skeleton';
import { EmptyList } from './EmptyList';
import { MovieList } from './MovieList';

function movie(id: number): Movie {
  return {
    adult: false,
    backdrop_path: null,
    genre_ids: [],
    id,
    original_language: 'en',
    original_title: `Movie ${id}`,
    overview: '',
    popularity: 1,
    poster_path: '/poster.jpg',
    release_date: '2024-01-01',
    title: `Movie ${id}`,
    video: false,
    vote_average: 7,
    vote_count: 10,
  };
}

function renderList(props: {
  movies: Movie[];
  isPending: boolean;
  onMoviePress?: jest.Mock;
  onMoviePressIn?: jest.Mock;
}) {
  const onMoviePress = props.onMoviePress ?? jest.fn();
  const onMoviePressIn = props.onMoviePressIn ?? jest.fn();
  let renderer: ReactTestRenderer.ReactTestRenderer;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <MovieList
        isPending={props.isPending}
        movies={props.movies}
        onMoviePress={onMoviePress}
        onMoviePressIn={onMoviePressIn}
      />,
    );
  });

  return {
    list: renderer!.root.findByType(FlatList),
    unmount: () => {
      ReactTestRenderer.act(() => {
        renderer.unmount();
      });
    },
    onMoviePress,
    onMoviePressIn,
  };
}

describe('MovieList', () => {
  test('shows skeleton placeholders while the list is loading', () => {
    const { list, unmount } = renderList({ movies: [], isPending: true });

    expect(list.props.data).toEqual([0, 1, 2, 3, 4, 5]);
    expect(list.props.numColumns).toBe(2);
    expect(list.props.renderItem().type).toBe(MovieCardSkeleton);

    unmount();
  });

  test('renders a movie card for each result', () => {
    const onMoviePress = jest.fn();
    const onMoviePressIn = jest.fn();
    const { list } = renderList({
      movies: [movie(1), movie(2)],
      isPending: false,
      onMoviePress,
      onMoviePressIn,
    });
    const element = list.props.renderItem({
      item: movie(1),
      index: 0,
      separators: {},
    });

    expect(list.props.data).toEqual([movie(1), movie(2)]);
    expect(list.props.keyExtractor(movie(4))).toBe('4');

    element.props.onPress(1);
    element.props.onPressIn(1);

    expect(onMoviePress).toHaveBeenCalledWith(1);
    expect(onMoviePressIn).toHaveBeenCalledWith(1);
  });

  test('offers an empty state when there are no movies', () => {
    const { list } = renderList({ movies: [], isPending: false });

    expect(list.props.ListEmptyComponent.type).toBe(EmptyList);
    expect(list.props.ListEmptyComponent.props).toEqual({
      title: 'No movies to show',
      message: 'Please try another category or search by name.',
    });
  });

  test('measures each row from the card height', () => {
    const { list } = renderList({ movies: [movie(1)], isPending: false });

    expect(list.props.getItemLayout(null, 3)).toEqual({
      length: movieCardRowHeight,
      offset: movieCardRowHeight,
      index: 3,
    });
  });
});
