import { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  FlatList,
  type ListRenderItemInfo,
} from 'react-native';
import { Movie } from '@/types/movies';
import { MovieCard } from '../MovieCard/MovieCard';
import { movieCardRowHeight } from '../MovieCard/MovieCard.styles';
import { MovieCardSkeleton } from '../MovieCard/MovieCard.skeleton';
import { styles } from './MovieList.styles';
import { EmptyList } from './EmptyList';

type MovieListProps = {
  movies: Movie[];
  isPending: boolean;
  onMoviePress: (movieId: number) => void;
  onMoviePressIn: (movieId: number) => void;
};

const COLUMNS = 2;
const INITIAL_NUM_TO_RENDER = 20;
const SKELETON_ITEMS = Array.from({ length: 6 }, (_, index) => index);

function getItemLayout(
  _: ArrayLike<Movie | number> | null | undefined,
  index: number,
) {
  return {
    length: movieCardRowHeight,
    offset: movieCardRowHeight * Math.floor(index / COLUMNS),
    index,
  };
}

export function MovieList({
  movies,
  isPending,
  onMoviePress,
  onMoviePressIn,
}: MovieListProps) {
  const skeletonOpacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    if (!isPending) {
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(skeletonOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(skeletonOpacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [isPending, skeletonOpacity]);

  const renderSkeleton = useCallback(
    () => <MovieCardSkeleton opacity={skeletonOpacity} />,
    [skeletonOpacity],
  );

  const renderMovie = useCallback(
    ({ item }: ListRenderItemInfo<Movie>) => (
      <MovieCard
        movie={item}
        onPress={onMoviePress}
        onPressIn={onMoviePressIn}
      />
    ),
    [onMoviePress, onMoviePressIn],
  );

  if (isPending) {
    return (
      <FlatList
        data={SKELETON_ITEMS}
        getItemLayout={getItemLayout}
        keyExtractor={item => `skeleton-${item}`}
        numColumns={COLUMNS}
        renderItem={renderSkeleton}
        style={styles.list}
      />
    );
  }

  return (
    <FlatList
      contentContainerStyle={
        movies.length === 0 ? styles.emptyContainer : undefined
      }
      data={movies}
      getItemLayout={getItemLayout}
      initialNumToRender={INITIAL_NUM_TO_RENDER}
      keyExtractor={item => String(item.id)}
      ListEmptyComponent={
        <EmptyList
          title="No movies to show"
          message="Please try another category or search by name."
        />
      }
      numColumns={COLUMNS}
      renderItem={renderMovie}
      style={styles.list}
      windowSize={INITIAL_NUM_TO_RENDER}
    />
  );
}
