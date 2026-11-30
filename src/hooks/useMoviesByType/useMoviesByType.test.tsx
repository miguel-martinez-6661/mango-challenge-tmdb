import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { getMoviesByType } from '@/api/movies';
import { MovieListType } from '@/types/movies';
import { useMoviesByType } from './useMoviesByType';

jest.mock('@/api/movies', () => ({
  TMDB_DEFAULT_LANGUAGE: 'en-US',
  getMoviesByType: jest.fn(),
}));

const mockedGetMoviesByType = jest.mocked(getMoviesByType);

const emptyPage = {
  page: 1,
  results: [],
  total_pages: 0,
  total_results: 0,
};

async function settleQueries() {
  await ReactTestRenderer.act(async () => {
    await Promise.resolve();
  });
  await ReactTestRenderer.act(() => {
    jest.runOnlyPendingTimers();
  });
}

function renderHook<T>(hook: () => T) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const result: { current: T } = { current: undefined as T };

  function Probe() {
    result.current = hook();
    return null;
  }

  ReactTestRenderer.act(() => {
    ReactTestRenderer.create(
      React.createElement(
        QueryClientProvider,
        { client },
        React.createElement(Probe),
      ),
    );
  });

  return result;
}

describe('useMoviesByType', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockedGetMoviesByType.mockReset();
    mockedGetMoviesByType.mockResolvedValue(emptyPage);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('loads the first page for the selected list type', async () => {
    const result = renderHook(() => useMoviesByType(MovieListType.TopRated));

    await settleQueries();

    expect(mockedGetMoviesByType).toHaveBeenCalledWith(
      MovieListType.TopRated,
      1,
      expect.any(AbortSignal),
    );
    expect(result.current.data).toEqual(emptyPage);
  });
});
