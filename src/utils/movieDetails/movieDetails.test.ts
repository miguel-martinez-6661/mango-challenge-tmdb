import type {
  MovieCrewMember,
  MovieDetails,
  MovieReleaseRegion,
} from '@/types/movies';
import {
  formatGenres,
  formatRuntime,
  formatVoteCount,
  getFeaturedCredits,
  getMovieInfo,
  getReleaseInfo,
  getTrailerUrl,
  reactionsForScore,
  releaseYear,
  userScorePercent,
} from './movieDetails';

function crewMember(
  overrides: Partial<MovieCrewMember> & Pick<MovieCrewMember, 'job'>,
): MovieCrewMember {
  return {
    id: 1,
    credit_id: 'credit',
    name: 'Name',
    department: 'Writing',
    ...overrides,
  };
}

function releaseRegion(
  dates: MovieReleaseRegion['release_dates'],
): MovieReleaseRegion {
  return { iso_3166_1: 'US', release_dates: dates };
}

function movie(overrides: Partial<MovieDetails> = {}): MovieDetails {
  return {
    adult: false,
    backdrop_path: '/back.jpg',
    belongs_to_collection: null,
    budget: 0,
    genres: [{ id: 1, name: 'Science Fiction' }],
    homepage: null,
    id: 1,
    imdb_id: null,
    original_language: 'en',
    original_title: 'Dune',
    overview: ' A desert planet. ',
    popularity: 1,
    poster_path: 'poster.jpg',
    release_date: '2024-03-15',
    revenue: 0,
    runtime: 125,
    status: 'Released',
    tagline: ' Beyond fear. ',
    title: 'Dune',
    video: false,
    vote_average: 8.24,
    vote_count: 1200,
    ...overrides,
  };
}

describe('userScorePercent', () => {
  test('hides a score when nobody has voted', () => {
    expect(userScorePercent(8, 0)).toBeUndefined();
  });

  test('rounds the average onto a 100-point scale', () => {
    expect(userScorePercent(8.24, 10)).toBe(82);
  });
});

describe('reactionsForScore', () => {
  test('picks reactions from the score bands', () => {
    expect(reactionsForScore(70)).toEqual(['🔥', '😍', '👏']);
    expect(reactionsForScore(50)).toEqual(['😬', '😐', '🤔']);
    expect(reactionsForScore(49)).toEqual(['🤢', '🤒', '😭']);
  });
});

describe('releaseYear', () => {
  test('reads a four-digit year from the start of the date', () => {
    expect(releaseYear('2024-03-15')).toBe('2024');
    expect(releaseYear('')).toBeUndefined();
    expect(releaseYear('March 2024')).toBeUndefined();
  });
});

describe('formatRuntime', () => {
  test('formats hours and minutes', () => {
    expect(formatRuntime(null)).toBeUndefined();
    expect(formatRuntime(0)).toBeUndefined();
    expect(formatRuntime(125)).toBe('2h 5m');
    expect(formatRuntime(120)).toBe('2h');
    expect(formatRuntime(45)).toBe('45m');
  });
});

describe('formatGenres', () => {
  test('joins genre names with a serial comma', () => {
    expect(formatGenres([])).toBeUndefined();
    expect(formatGenres([{ name: '' }])).toBeUndefined();
    expect(formatGenres([{ name: 'Drama' }])).toBe('Drama');
    expect(formatGenres([{ name: 'Drama' }, { name: 'Crime' }])).toBe(
      'Drama and Crime',
    );
    expect(
      formatGenres([
        { name: 'Drama' },
        { name: 'Crime' },
        { name: 'Thriller' },
      ]),
    ).toBe('Drama, Crime, and Thriller');
  });
});

describe('getTrailerUrl', () => {
  test('prefers an official YouTube trailer, then any trailer, then a teaser', () => {
    expect(
      getTrailerUrl(
        movie({
          videos: {
            results: [
              {
                id: '1',
                key: 'teaser',
                name: 'Teaser',
                site: 'YouTube',
                type: 'Teaser',
                official: true,
              },
              {
                id: '2',
                key: 'fan',
                name: 'Fan trailer',
                site: 'YouTube',
                type: 'Trailer',
                official: false,
              },
              {
                id: '3',
                key: 'official',
                name: 'Official',
                site: 'YouTube',
                type: 'Trailer',
                official: true,
              },
            ],
          },
        }),
      ),
    ).toBe('https://www.youtube.com/watch?v=official');

    expect(
      getTrailerUrl(
        movie({
          videos: {
            results: [
              {
                id: '1',
                key: 'teaser',
                name: 'Teaser',
                site: 'YouTube',
                type: 'Teaser',
                official: true,
              },
            ],
          },
        }),
      ),
    ).toBe('https://www.youtube.com/watch?v=teaser');

    expect(getTrailerUrl(movie())).toBeUndefined();
  });
});

describe('getFeaturedCredits', () => {
  test('ranks featured jobs, drops duplicates, and keeps six', () => {
    const crew = [
      crewMember({ id: 2, name: 'Writer', job: 'Writer' }),
      crewMember({ id: 1, name: 'Director', job: 'Director' }),
      crewMember({
        id: 1,
        credit_id: 'again',
        name: 'Director',
        job: 'Director',
      }),
      crewMember({ id: 3, name: 'Composer', job: 'Original Music Composer' }),
      crewMember({ id: 4, name: 'Story', job: 'Story' }),
      crewMember({ id: 5, name: 'Novel', job: 'Novel' }),
      crewMember({ id: 6, name: 'Characters', job: 'Characters' }),
      crewMember({ id: 7, name: 'Adaptation', job: 'Adaptation' }),
      crewMember({ id: 8, name: 'Creator', job: 'Creator' }),
    ];

    expect(getFeaturedCredits(crew)).toEqual([
      { id: 1, name: 'Director', job: 'Director' },
      { id: 2, name: 'Writer', job: 'Writer' },
      { id: 4, name: 'Story', job: 'Story' },
      { id: 5, name: 'Novel', job: 'Novel' },
      { id: 6, name: 'Characters', job: 'Characters' },
      { id: 7, name: 'Adaptation', job: 'Adaptation' },
    ]);
  });
});

describe('getReleaseInfo', () => {
  test('uses the US theatrical date that has a certification', () => {
    expect(
      getReleaseInfo(
        movie({
          release_dates: {
            results: [
              releaseRegion([
                {
                  certification: '',
                  iso_639_1: 'en',
                  note: '',
                  release_date: '2024-02-01',
                  type: 3,
                },
                {
                  certification: 'PG-13',
                  iso_639_1: 'en',
                  note: '',
                  release_date: '2024-03-01T00:00:00.000Z',
                  type: 3,
                },
              ]),
            ],
          },
        }),
      ),
    ).toEqual({
      certification: 'PG-13',
      dateLabel: '03/01/2024',
      country: 'US',
    });
  });

  test('falls back to the movie release date when the US region has no dates', () => {
    expect(getReleaseInfo(movie())).toEqual({
      certification: undefined,
      dateLabel: '03/15/2024',
      country: undefined,
    });
  });
});

describe('formatVoteCount', () => {
  test('formats the count for US English', () => {
    expect(formatVoteCount(1200)).toBe('1,200 votes');
  });
});

describe('getMovieInfo', () => {
  test('assembles the details screen fields', () => {
    expect(
      getMovieInfo(
        movie({
          credits: {
            cast: [],
            crew: [crewMember({ id: 1, name: 'Denis', job: 'Director' })],
          },
        }),
      ),
    ).toEqual({
      year: '2024',
      score: 82,
      reactions: ['🔥', '😍', '👏'],
      release: {
        certification: undefined,
        dateLabel: '03/15/2024',
        country: undefined,
      },
      runtime: '2h 5m',
      genres: 'Science Fiction',
      trailerUrl: undefined,
      credits: [{ id: 1, name: 'Denis', job: 'Director' }],
      backdropUrl: 'https://image.tmdb.org/t/p/w1280/back.jpg',
      posterUrl: 'https://image.tmdb.org/t/p/w500/poster.jpg',
      tagline: 'Beyond fear.',
      overview: 'A desert planet.',
    });
  });
});
