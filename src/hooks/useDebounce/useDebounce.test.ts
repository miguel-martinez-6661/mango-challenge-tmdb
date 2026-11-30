import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useDebounce } from './useDebounce';

function renderHook<TProps, TResult>(
  hook: (props: TProps) => TResult,
  initialProps: TProps,
) {
  const result: { current: TResult } = { current: undefined as TResult };
  const propsRef = { current: initialProps };

  function Probe() {
    result.current = hook(propsRef.current);
    return null;
  }

  let renderer: ReactTestRenderer.ReactTestRenderer;

  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(React.createElement(Probe));
  });

  return {
    result,
    rerender(nextProps: TProps) {
      propsRef.current = nextProps;
      ReactTestRenderer.act(() => {
        renderer.update(React.createElement(Probe));
      });
    },
    unmount() {
      ReactTestRenderer.act(() => {
        renderer.unmount();
      });
    },
  };
}

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('returns the initial value before the delay elapses', () => {
    const hook = renderHook(
      ({ value, delay }: { value: string; delay: number }) =>
        useDebounce(value, delay),
      { value: 'dune', delay: 300 },
    );

    hook.rerender({ value: 'dune 2', delay: 300 });

    expect(hook.result.current).toBe('dune');
  });

  test('updates the value after the delay', () => {
    const hook = renderHook(
      ({ value, delay }: { value: string; delay: number }) =>
        useDebounce(value, delay),
      { value: 'dune', delay: 300 },
    );

    hook.rerender({ value: 'dune 2', delay: 300 });
    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(299);
    });
    expect(hook.result.current).toBe('dune');

    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(hook.result.current).toBe('dune 2');
  });

  test('keeps the latest value when the input changes again before the delay', () => {
    const hook = renderHook(
      ({ value, delay }: { value: string; delay: number }) =>
        useDebounce(value, delay),
      { value: 'a', delay: 300 },
    );

    hook.rerender({ value: 'ab', delay: 300 });
    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(200);
    });
    hook.rerender({ value: 'abc', delay: 300 });
    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(299);
    });

    expect(hook.result.current).toBe('a');

    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(hook.result.current).toBe('abc');
  });

  test('does not update after unmount', () => {
    const hook = renderHook(
      ({ value, delay }: { value: string; delay: number }) =>
        useDebounce(value, delay),
      { value: 'a', delay: 300 },
    );

    hook.rerender({ value: 'b', delay: 300 });
    hook.unmount();
    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(hook.result.current).toBe('a');
  });
});
