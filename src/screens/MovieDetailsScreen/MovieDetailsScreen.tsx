import { useLayoutEffect } from 'react';
import {
  useNavigation,
  type StaticScreenProps,
} from '@react-navigation/native';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { LoadError } from '@/components/LoadError/LoadError';
import { ScoreRing } from '@/components/ScoreRing/ScoreRing';
import { useMovieDetails } from '@/hooks/useMovieDetails';
import { getMovieInfo } from '@/utils/movieDetails';
import { MovieDetailsSkeleton } from './MovieDetailsScreen.skeleton';
import { styles } from './MovieDetailsScreen.styles';

type Props = StaticScreenProps<{
  movieId: number;
}>;

export function MovieDetailsScreen({ route }: Props) {
  const navigation = useNavigation();
  const { data, isLoading, error, refetch } = useMovieDetails(
    route.params.movieId,
  );

  useLayoutEffect(() => {
    navigation.setOptions({ title: data?.title ?? 'Details' });
  }, [data?.title, navigation]);

  if (isLoading) {
    return <MovieDetailsSkeleton />;
  }

  if (error || !data) {
    return (
      <LoadError
        message={error?.message ?? 'This movie could not be loaded.'}
        onRetry={() => refetch()}
      />
    );
  }

  const {
    year,
    score,
    reactions,
    release,
    runtime,
    genres,
    trailerUrl,
    credits,
    backdropUrl,
    posterUrl,
    tagline,
    overview,
  } = getMovieInfo(data);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        {backdropUrl ? (
          <Image
            accessible={false}
            source={{ uri: backdropUrl }}
            style={styles.backdrop}
          />
        ) : null}
        <View pointerEvents="none" style={styles.heroFade} />
        {posterUrl ? (
          <Image
            accessibilityLabel={`${data.title} poster`}
            source={{ uri: posterUrl }}
            style={styles.poster}
          />
        ) : null}
      </View>

      <Text style={styles.title}>
        {data.title}
        {year ? <Text style={styles.year}> ({year})</Text> : null}
      </Text>

      <View style={styles.scoreRow}>
        <View style={styles.scorePill}>
          {score == null ? (
            <Text style={styles.userScore}>NR</Text>
          ) : (
            <ScoreRing percent={score} />
          )}
          <Text style={styles.userScore}>User Score</Text>
          {reactions.length > 0 ? (
            <View style={styles.reactions}>
              {reactions.map(emoji => (
                <Text key={emoji} style={styles.reaction}>
                  {emoji}
                </Text>
              ))}
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.facts}>
        {release.certification ? (
          <View style={styles.certification}>
            <Text style={styles.certificationText}>
              {release.certification}
            </Text>
          </View>
        ) : null}
        {release.dateLabel ? (
          <Text style={styles.fact}>
            {release.dateLabel}
            {release.country ? ` (${release.country})` : ''}
          </Text>
        ) : null}
        {release.dateLabel && runtime ? (
          <Text style={styles.fact}>•</Text>
        ) : null}
        {runtime ? <Text style={styles.fact}>{runtime}</Text> : null}
        {trailerUrl ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              Linking.openURL(trailerUrl).catch(() => undefined);
            }}
            style={styles.trailer}
          >
            <Text style={styles.trailerIcon}>▶</Text>
            <Text style={styles.trailerLabel}>Play Trailer</Text>
          </Pressable>
        ) : null}
      </View>

      {genres ? <Text style={styles.genres}>{genres}</Text> : null}
      {tagline ? <Text style={styles.tagline}>{tagline}</Text> : null}

      {overview ? (
        <>
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.overview}>{overview}</Text>
        </>
      ) : null}

      {credits.length > 0 ? (
        <View style={styles.credits}>
          {credits.map(credit => (
            <View key={`${credit.id}-${credit.job}`} style={styles.credit}>
              <Text style={styles.creditName}>{credit.name}</Text>
              <Text style={styles.creditJob}>{credit.job}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}
