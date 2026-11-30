import { useQuery } from '@tanstack/react-query';
import { TMDB_DEFAULT_LANGUAGE, searchMovies } from '@/api/movies';

export function useSearchMovies(searchTerm: string) {
  const query = searchTerm.trim();

  return useQuery({
    queryKey: [
      'movies',
      'search',
      {
        query,
        language: TMDB_DEFAULT_LANGUAGE,
        includeAdult: false,
      },
    ],
    queryFn: ({ signal }) => searchMovies(query, 1, signal),
    enabled: query.length > 0,
  });
}
