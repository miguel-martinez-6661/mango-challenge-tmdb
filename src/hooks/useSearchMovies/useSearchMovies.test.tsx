import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { searchMovies } from '@/api/movies';
import { useSearchMovies } from './useSearchMovies';

jest.mock('@/api/movies', () => ({
  TMDB_DEFAULT_LANGUAGE: 'en-US',
  searchMovies: jest.fn(),
}));

const mockedSearchMovies = jest.mocked(searchMovies);

const emptyPage = {
  page: 1,
  results: [],
  total_pages: 0,
  total_results: 0,
};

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

  let renderer: ReactTestRenderer.ReactTestRenderer;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      React.createElement(
        QueryClientProvider,
        { client },
        React.createElement(Probe),
      ),
    );
  });

  return {
    result,
    rerender(nextProps: TProps) {
      propsRef.current = nextProps;
      ReactTestRenderer.act(() => {
        renderer.update(
          React.createElement(
            QueryClientProvider,
            { client },
            React.createElement(Probe),
          ),
        );
      });
    },
  };
}

async function settleQueries() {
  await ReactTestRenderer.act(async () => {
    await Promise.resolve();
  });
  await ReactTestRenderer.act(() => {
    jest.runOnlyPendingTimers();
  });
}

describe('useSearchMovies', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockedSearchMovies.mockReset();
    mockedSearchMovies.mockResolvedValue(emptyPage);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('does not search a blank term', async () => {
    const hook = renderHook(useSearchMovies, '   ');

    await settleQueries();

    expect(mockedSearchMovies).not.toHaveBeenCalled();
    expect(hook.result.current.fetchStatus).toBe('idle');
  });

  test('searches the trimmed term', async () => {
    const hook = renderHook(useSearchMovies, '  dune  ');

    await settleQueries();

    expect(mockedSearchMovies).toHaveBeenCalledWith(
      'dune',
      1,
      expect.any(AbortSignal),
    );
    expect(hook.result.current.data).toEqual(emptyPage);
  });
});
