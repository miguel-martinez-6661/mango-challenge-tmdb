import { queryOptions, useQuery } from '@tanstack/react-query';
import { TMDB_DEFAULT_LANGUAGE, getMovieDetails } from '@/api/movies';
import { queryClient } from '@/config/queryClient';

export function movieDetailsQueryOptions(movieId: number) {
  return queryOptions({
    queryKey: [
      'movies',
      'details',
      movieId,
      { language: TMDB_DEFAULT_LANGUAGE },
    ],
    queryFn: ({ signal }) => getMovieDetails(movieId, signal),
    enabled: Number.isInteger(movieId) && movieId > 0,
  });
}

export function useMovieDetails(movieId: number) {
  return useQuery(movieDetailsQueryOptions(movieId));
}

export function prefetchMovieDetails(movieId: number) {
  return queryClient.query(movieDetailsQueryOptions(movieId)).catch(() => undefined);
}
