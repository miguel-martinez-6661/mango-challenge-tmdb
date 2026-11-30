import React from 'react';
import { Image, View } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import type { Movie } from '@/types/movies';
import { MovieCard } from './MovieCard';

function movie(overrides: Partial<Movie> = {}): Movie {
  return {
    adult: false,
    backdrop_path: null,
    genre_ids: [],
    id: 7,
    original_language: 'en',
    original_title: 'Dune',
    overview: '',
    popularity: 1,
    poster_path: '/poster.jpg',
    release_date: '2024-03-15',
    title: 'Dune',
    video: false,
    vote_average: 8.24,
    vote_count: 1200,
    ...overrides,
  };
}

function renderCard(item = movie()) {
  const onPress = jest.fn();
  const onPressIn = jest.fn();
  let renderer: ReactTestRenderer.ReactTestRenderer;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <MovieCard movie={item} onPress={onPress} onPressIn={onPressIn} />,
    );
  });

  return { renderer: renderer!, onPress, onPressIn };
}

describe('MovieCard', () => {
  test('shows the title, score, and vote count', () => {
    const { renderer } = renderCard();
    const text = renderer.toJSON();

    expect(JSON.stringify(text)).toContain('Dune');
    expect(JSON.stringify(text)).toContain('8.2');
    expect(JSON.stringify(text)).toContain('1,200 votes');
    expect(renderer.root.findByType(Image).props.source).toEqual({
      uri: 'https://image.tmdb.org/t/p/w342/poster.jpg',
    });
  });

  test('uses a placeholder when the movie has no poster', () => {
    const { renderer } = renderCard(movie({ poster_path: null }));

    expect(renderer.root.findAllByType(Image)).toHaveLength(0);
    expect(renderer.root.findAllByType(View).length).toBeGreaterThan(0);
  });

  test('reports the movie id when pressed', () => {
    const { renderer, onPress, onPressIn } = renderCard();
    const pressable = renderer.root.findByProps({
      accessibilityRole: 'button',
    });

    pressable.props.onPress();
    pressable.props.onPressIn();

    expect(onPress).toHaveBeenCalledWith(7);
    expect(onPressIn).toHaveBeenCalledWith(7);
    expect(pressable.props.accessibilityLabel).toBe(
      'Dune, rated 8.2 from 1200 votes',
    );
  });
});
