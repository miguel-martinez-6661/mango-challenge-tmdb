import { getNextTmdbPage } from '@/api/movies';
import { getBackdropUrl, getPosterUrl } from '@/utils/movieImage';

test('stops before TMDB rejects the next page', () => {
  expect(getNextTmdbPage(1, 10)).toBe(2);
  expect(getNextTmdbPage(10, 10)).toBeUndefined();
  expect(getNextTmdbPage(499, 1000)).toBe(500);
  expect(getNextTmdbPage(500, 1000)).toBeUndefined();
});

test('builds poster and backdrop urls only when a path exists', () => {
  expect(getPosterUrl(null)).toBeUndefined();
  expect(getPosterUrl('')).toBeUndefined();
  expect(getPosterUrl('   ')).toBeUndefined();
  expect(getPosterUrl('/abc.jpg')).toBe(
    'https://image.tmdb.org/t/p/w342/abc.jpg',
  );
  expect(getPosterUrl('abc.jpg', 'w500')).toBe(
    'https://image.tmdb.org/t/p/w500/abc.jpg',
  );
  expect(getBackdropUrl('/back.jpg')).toBe(
    'https://image.tmdb.org/t/p/w1280/back.jpg',
  );
});
