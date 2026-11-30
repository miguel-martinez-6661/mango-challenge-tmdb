import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { TMDB_DEFAULT_LANGUAGE, getMoviesByType } from '@/api/movies';
import { MovieListType } from '@/types/movies';

export function useMoviesByType(type: MovieListType) {
  return useQuery({
    queryKey: ['movies', type, { language: TMDB_DEFAULT_LANGUAGE }],
    queryFn: ({ signal }) => getMoviesByType(type, 1, signal),
    placeholderData: keepPreviousData,
  });
}
