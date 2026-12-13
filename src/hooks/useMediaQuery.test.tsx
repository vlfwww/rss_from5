import { act, renderHook } from '@testing-library/react';
import { useMediaQuery } from './useMediaQuery';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

interface MockMediaQueryList {
  mediaQueryList: MediaQueryList;
  setMatches: (matches: boolean) => void;
}

function createMockMediaQueryList(query: string, initialMatch: boolean): MockMediaQueryList {
  let matches = initialMatch;
  const mediaQueryList = Object.assign(new EventTarget(), {
    media: query,
    onchange: null,
  }) as MediaQueryList;

  Object.defineProperty(mediaQueryList, 'matches', {
    get: () => matches,
  });

  return {
    mediaQueryList,
    setMatches(nextMatches) {
      matches = nextMatches;
      mediaQueryList.dispatchEvent(new Event('change'));
    },
  };
}

it('returns the current match and updates when the media query changes', () => {
  const query = '(min-width: 600px)';
  const mock = createMockMediaQueryList(query, true);
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mock.mediaQueryList),
  );

  const { result } = renderHook(() => useMediaQuery(query));

  expect(result.current).toBe(true);

  act(() => {
    mock.setMatches(false);
  });

  expect(result.current).toBe(false);
});

it('replaces the listener when the query changes and removes it on unmount', () => {
  const firstQuery = '(min-width: 600px)';
  const secondQuery = '(prefers-reduced-motion: reduce)';
  const firstMock = createMockMediaQueryList(firstQuery, true);
  const secondMock = createMockMediaQueryList(secondQuery, false);
  const firstRemoveListener = vi.spyOn(firstMock.mediaQueryList, 'removeEventListener');
  const secondAddListener = vi.spyOn(secondMock.mediaQueryList, 'addEventListener');
  const secondRemoveListener = vi.spyOn(secondMock.mediaQueryList, 'removeEventListener');
  const matchMedia = vi.fn((query: string) =>
    query === firstQuery ? firstMock.mediaQueryList : secondMock.mediaQueryList,
  );
  vi.stubGlobal('matchMedia', matchMedia);

  const { result, rerender, unmount } = renderHook(
    ({ query }: { query: string }) => useMediaQuery(query),
    { initialProps: { query: firstQuery } },
  );

  expect(result.current).toBe(true);

  rerender({ query: secondQuery });

  expect(firstRemoveListener).toHaveBeenCalledWith('change', expect.any(Function));
  expect(secondAddListener).toHaveBeenCalledWith('change', expect.any(Function));
  expect(result.current).toBe(false);

  unmount();

  expect(secondRemoveListener).toHaveBeenCalledWith('change', expect.any(Function));
});
