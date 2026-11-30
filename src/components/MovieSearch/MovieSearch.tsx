import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDebounce } from '@/hooks/useDebounce';
import { prefetchMovieDetails } from '@/hooks/useMovieDetails';
import { useSearchMovies } from '@/hooks/useSearchMovies';
import { colors } from '@/theme';
import { SearchResultsDropdown } from './SearchResultsDropdown';
import { styles } from './MovieSearch.styles';

const SEARCH_DEBOUNCE_MS = 300;
const BLUR_DISMISS_MS = 200;

export function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedQuery = useDebounce(searchTerm.trim(), SEARCH_DEBOUNCE_MS);
  const { data, isFetching, isSuccess, isError, error } =
    useSearchMovies(debouncedQuery);
  const { navigate } = useNavigation();
  const [isFocused, setIsFocused] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [fieldHeight, setFieldHeight] = useState(0);
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const trimmedInput = searchTerm.trim();
  const querySettled =
    trimmedInput.length > 0 && trimmedInput === debouncedQuery;
  const movies = data?.results ?? [];
  const showDropdown =
    isFocused &&
    !isDismissed &&
    fieldHeight > 0 &&
    querySettled &&
    !isFetching &&
    (isSuccess || isError);

  useEffect(() => {
    return () => {
      if (blurTimeoutRef.current != null) {
        clearTimeout(blurTimeoutRef.current);
      }
    };
  }, []);

  const open = () => {
    if (blurTimeoutRef.current != null) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }

    setIsDismissed(false);
    setIsFocused(true);
  };

  const hideDropdown = () => {
    if (blurTimeoutRef.current != null) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }

    setIsDismissed(true);
    setIsFocused(false);
    Keyboard.dismiss();
  };

  const scheduleClose = () => {
    blurTimeoutRef.current = setTimeout(() => {
      setIsFocused(false);
    }, BLUR_DISMISS_MS);
  };

  const openMovie = (movieId: number) => {
    if (blurTimeoutRef.current != null) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }

    setIsFocused(false);
    navigate('MovieDetails', { movieId });
  };

  return (
    <>
      <View
        style={styles.field}
        onLayout={event => {
          const nextHeight = event.nativeEvent.layout.height;
          setFieldHeight(currentHeight =>
            currentHeight === nextHeight ? currentHeight : nextHeight,
          );
        }}
      >
        <TextInput
          accessibilityLabel="Search movies"
          accessibilityRole="search"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="never"
          placeholder="Search movies"
          placeholderTextColor={colors.textMuted}
          returnKeyType="search"
          style={styles.input}
          value={searchTerm}
          onBlur={scheduleClose}
          onChangeText={value => {
            setIsDismissed(false);
            setSearchTerm(value);
          }}
          onFocus={open}
        />
        {trimmedInput.length > 0 && (isFetching || !querySettled) ? (
          <ActivityIndicator color={colors.accent} size="small" />
        ) : null}
        {trimmedInput.length > 0 && querySettled && !isFetching ? (
          <Pressable
            accessibilityLabel="Clear search"
            accessibilityRole="button"
            hitSlop={8}
            style={styles.clear}
            onPress={() => setSearchTerm('')}
          >
            <Text style={styles.clearLabel}>✕</Text>
          </Pressable>
        ) : null}
      </View>

      {showDropdown ? (
        <View
          pointerEvents="box-none"
          style={[styles.overlay, { top: fieldHeight }]}
        >
          <Pressable
            accessible={false}
            style={styles.backdrop}
            onPress={hideDropdown}
          />
          <SearchResultsDropdown
            errorMessage={
              error instanceof Error
                ? error.message
                : 'Could not search movies.'
            }
            isError={isError}
            movies={movies}
            onMoviePress={openMovie}
            onMoviePressIn={prefetchMovieDetails}
          />
        </View>
      ) : null}
    </>
  );
}
