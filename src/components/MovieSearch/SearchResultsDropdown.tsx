import { ScrollView, Text, View } from 'react-native';
import type { Movie } from '@/types/movies';
import { SearchResultRow } from './SearchResultRow';
import { styles } from './SearchResultsDropdown.styles';

type SearchResultsDropdownProps = {
  movies: Movie[];
  isError: boolean;
  errorMessage?: string;
  onMoviePress: (movieId: number) => void;
  onMoviePressIn?: (movieId: number) => void;
};

export function SearchResultsDropdown({
  movies,
  isError,
  errorMessage = 'Could not search movies.',
  onMoviePress,
  onMoviePressIn,
}: SearchResultsDropdownProps) {
  return (
    <View style={styles.dropdown}>
      {isError ? (
        <View style={styles.status}>
          <Text style={styles.statusText}>{errorMessage}</Text>
        </View>
      ) : movies.length === 0 ? (
        <View style={styles.status}>
          <Text style={styles.statusText}>No movies found</Text>
        </View>
      ) : (
        <ScrollView keyboardShouldPersistTaps="handled">
          {movies.map(movie => (
            <SearchResultRow
              key={movie.id}
              movie={movie}
              onPress={() => onMoviePress(movie.id)}
              onPressIn={
                onMoviePressIn == null
                  ? undefined
                  : () => {
                      void onMoviePressIn(movie.id);
                    }
              }
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}
