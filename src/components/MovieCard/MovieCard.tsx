import { memo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Movie } from '@/types/movies';
import { getPosterUrl } from '@/utils/movieImage';
import { styles } from './MovieCard.styles';

type MovieCardProps = {
  movie: Movie;
  onPress: (movieId: number) => void;
  onPressIn?: (movieId: number) => void;
};

function formatVoteCount(voteCount: number) {
  return `${voteCount.toLocaleString('en-US')} votes`;
}

function MovieCardComponent({ movie, onPress, onPressIn }: MovieCardProps) {
  const posterUrl = getPosterUrl(movie.poster_path);
  const scoreLabel = movie.vote_average.toFixed(1);

  return (
    <Pressable
      accessibilityLabel={`${movie.title}, rated ${scoreLabel} from ${movie.vote_count} votes`}
      accessibilityRole="button"
      style={styles.container}
      onPress={() => onPress(movie.id)}
      onPressIn={
        onPressIn == null
          ? undefined
          : () => {
              void onPressIn(movie.id);
            }
      }
    >
      {posterUrl == null ? (
        <View style={styles.skeletonImage} />
      ) : (
        <Image
          accessible={false}
          resizeMode="cover"
          source={{ uri: posterUrl }}
          style={styles.image}
        />
      )}
      <Text numberOfLines={2} style={styles.title}>
        {movie.title}
      </Text>
      <View style={styles.score}>
        <Text style={styles.scoreValue}>{scoreLabel}</Text>
        <Text numberOfLines={1} style={styles.voteCount}>
          {formatVoteCount(movie.vote_count)}
        </Text>
      </View>
    </Pressable>
  );
}

export const MovieCard = memo(MovieCardComponent);
