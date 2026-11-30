import { Image, Pressable, Text, View } from 'react-native';
import type { Movie } from '@/types/movies';
import { getPosterUrl } from '@/utils/movieImage';
import { styles } from './SearchResultRow.styles';

type SearchResultRowProps = {
  movie: Movie;
  onPress: () => void;
  onPressIn?: () => void;
};

function releaseYear(releaseDate: string) {
  const year = releaseDate.slice(0, 4);

  return /^\d{4}$/.test(year) ? year : '';
}

export function SearchResultRow({
  movie,
  onPress,
  onPressIn,
}: SearchResultRowProps) {
  const posterUrl = getPosterUrl(movie.poster_path, 'w92');
  const year = releaseYear(movie.release_date);

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={onPress}
      onPressIn={onPressIn}
    >
      {posterUrl ? (
        <Image source={{ uri: posterUrl }} style={styles.poster} />
      ) : (
        <View style={styles.posterFallback} />
      )}
      <View style={styles.rowText}>
        <Text numberOfLines={1} style={styles.title}>
          {movie.title}
        </Text>
        {year ? <Text style={styles.year}>{year}</Text> : null}
      </View>
    </Pressable>
  );
}
