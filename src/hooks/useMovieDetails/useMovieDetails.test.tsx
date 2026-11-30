import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { getMovieDetails } from '@/api/movies';
import { queryClient } from '@/config/queryClient';
import type { MovieDetails } from '@/types/movies';
import { prefetchMovieDetails, useMovieDetails } from './useMovieDetails';

jest.mock('@/api/movies', () => ({
  TMDB_DEFAULT_LANGUAGE: 'en-US',
  getMovieDetails: jest.fn(),
}));

const mockedGetMovieDetails = jest.mocked(getMovieDetails);

const movie = { id: 7, title: 'Dune' } as MovieDetails;

function renderHook<TProps, TResult>(
  hook: (props: TProps) => TResult,
  initialProps: TProps,
) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const result: { current: TResult } = { current: undefined as TResult };
  const propsRef = { current: initialProps };

  function Probe() {
    result.current = hook(propsRef.current);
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

async function settleQueries() {
  await ReactTestRenderer.act(async () => {
    await Promise.resolve();
  });
  await ReactTestRenderer.act(() => {
    jest.runOnlyPendingTimers();
  });
}

describe('useMovieDetails', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockedGetMovieDetails.mockReset();
    mockedGetMovieDetails.mockResolvedValue(movie);
    queryClient.clear();
  });

  afterEach(() => {
    queryClient.clear();
    jest.useRealTimers();
  });

  test('skips ids that are not positive integers', async () => {
    renderHook(useMovieDetails, 0);

    await settleQueries();

    expect(mockedGetMovieDetails).not.toHaveBeenCalled();
  });

  test('loads details for a positive movie id', async () => {
    const result = renderHook(useMovieDetails, 7);

    await settleQueries();

    expect(mockedGetMovieDetails).toHaveBeenCalledWith(
      7,
      expect.any(AbortSignal),
    );
    expect(result.current.data).toEqual(movie);
  });

  test('prefetches details through the shared query client', async () => {
    const querySpy = jest.spyOn(queryClient, 'query');

    prefetchMovieDetails(7);
    await ReactTestRenderer.act(async () => {
      await querySpy.mock.results[0]?.value;
    });
    await ReactTestRenderer.act(() => {
      jest.runOnlyPendingTimers();
    });

    expect(mockedGetMovieDetails).toHaveBeenCalledWith(
      7,
      expect.any(AbortSignal),
    );
    querySpy.mockRestore();
  });
});
