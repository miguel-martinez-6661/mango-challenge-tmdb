import {
  getBackdropUrl,
  getPosterUrl,
  detailPosterSize,
  listPosterSize,
} from './movieImage';

describe('movie image urls', () => {
  test('returns undefined when the path is missing or blank', () => {
    expect(getPosterUrl(null)).toBeUndefined();
    expect(getPosterUrl(undefined)).toBeUndefined();
    expect(getPosterUrl('')).toBeUndefined();
    expect(getPosterUrl('   ')).toBeUndefined();
    expect(getBackdropUrl(null)).toBeUndefined();
  });

  test('builds a poster url with the list size by default', () => {
    expect(getPosterUrl('/abc.jpg')).toBe(
      `https://image.tmdb.org/t/p/${listPosterSize}/abc.jpg`,
    );
  });

  test('adds a leading slash and honors an explicit size', () => {
    expect(getPosterUrl('abc.jpg', detailPosterSize)).toBe(
      `https://image.tmdb.org/t/p/${detailPosterSize}/abc.jpg`,
    );
  });

  test('builds a backdrop url with the detail size by default', () => {
    expect(getBackdropUrl('/back.jpg')).toBe(
      'https://image.tmdb.org/t/p/w1280/back.jpg',
    );
    expect(getBackdropUrl('back.jpg', 'w780')).toBe(
      'https://image.tmdb.org/t/p/w780/back.jpg',
    );
  });
});
