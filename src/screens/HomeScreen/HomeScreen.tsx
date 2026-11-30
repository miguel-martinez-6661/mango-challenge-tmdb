import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LoadError } from '@/components/LoadError/LoadError';
import { MovieList } from '@/components/MovieList/MovieList';
import { MovieSearch } from '@/components/MovieSearch/MovieSearch';
import { Tab } from '@/components/Tab/Tab';
import { prefetchMovieDetails } from '@/hooks/useMovieDetails';
import { useMoviesByType } from '@/hooks/useMoviesByType';
import { MovieListType } from '@/types/movies';
import { availableTabs } from './HomeScreen.constants';
import { styles } from './HomeScreen.styles';

export function HomeScreen() {
  const { navigate } = useNavigation();

  const [selectedTabId, setSelectedTabId] = useState<MovieListType>(
    MovieListType.Popular,
  );

  const { data, isPending, isError, error, refetch } =
    useMoviesByType(selectedTabId);

  const openMovie = useCallback(
    (movieId: number) => {
      navigate('MovieDetails', { movieId });
    },
    [navigate],
  );

  return (
    <View style={styles.container}>
      <MovieSearch />
      <Tab
        tabs={availableTabs}
        selectedTab={selectedTabId}
        onSelectTab={tabId => setSelectedTabId(tabId as MovieListType)}
      />

      {isPending ? (
        <MovieList
          isPending
          movies={[]}
          onMoviePress={openMovie}
          onMoviePressIn={prefetchMovieDetails}
        />
      ) : isError ? (
        <LoadError message={error.message} onRetry={() => refetch()} />
      ) : (
        <MovieList
          isPending={false}
          movies={data?.results ?? []}
          onMoviePress={openMovie}
          onMoviePressIn={prefetchMovieDetails}
        />
      )}
    </View>
  );
}
