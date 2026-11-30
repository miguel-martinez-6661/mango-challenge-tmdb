import type {
  Movie,
  MovieDetails,
  MovieListType,
  PaginatedResponse,
} from '@/types/movies';
import { assertTmdbConfigured } from '@/config/env';
import { apiClient } from './client';

export const TMDB_DEFAULT_LANGUAGE = 'en-US';
export const TMDB_MAX_PAGE = 500;

export function getNextTmdbPage(
  page: number,
  totalPages: number,
): number | undefined {
  if (page < totalPages && page < TMDB_MAX_PAGE) {
    return page + 1;
  }

  return undefined;
}

export async function getMoviesByType(
  type: MovieListType,
  page = 1,
  signal?: AbortSignal,
): Promise<PaginatedResponse<Movie>> {
  assertTmdbConfigured();

  const response = await apiClient.get<PaginatedResponse<Movie>>(
    `/movie/${type}`,
    {
      params: {
        language: TMDB_DEFAULT_LANGUAGE,
        page,
      },
      signal,
    },
  );

  return response.data;
}

export async function getMovieDetails(
  movieId: number,
  signal?: AbortSignal,
): Promise<MovieDetails> {
  assertTmdbConfigured();

  if (!Number.isInteger(movieId) || movieId <= 0) {
    throw new Error(
      `Expected a positive integer movie id, received ${String(movieId)}.`,
    );
  }

  const response = await apiClient.get<MovieDetails>(`/movie/${movieId}`, {
    params: {
      language: TMDB_DEFAULT_LANGUAGE,
      append_to_response: 'credits,videos,release_dates',
    },
    signal,
  });

  return response.data;
}

export async function searchMovies(
  query: string,
  page = 1,
  signal?: AbortSignal,
): Promise<PaginatedResponse<Movie>> {
  assertTmdbConfigured();

  const response = await apiClient.get<PaginatedResponse<Movie>>(
    '/search/movie',
    {
      params: {
        query,
        page,
        include_adult: false,
        language: TMDB_DEFAULT_LANGUAGE,
      },
      signal,
    },
  );

  return response.data;
}
