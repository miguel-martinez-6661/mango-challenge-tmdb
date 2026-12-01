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
import { prefetchMovieDetails, useDebounce, useSearchMovies } from '@/hooks';
import { colors } from '@/theme';
import { SearchResultsDropdown } from './SearchResultsDropdown';
import { styles } from './MovieSearch.styles';

const SEARCH_DEBOUNCE_MS = 300;
const BLUR_DISMISS_MS = 200;
const SEARCH_ERROR_FALLBACK = 'Could not search movies.';

export function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [fieldHeight, setFieldHeight] = useState(0);
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const trimmedInput = searchTerm.trim();
  const debouncedQuery = useDebounce(trimmedInput, SEARCH_DEBOUNCE_MS);
  const { data, isFetching, isSuccess, isError, error } =
    useSearchMovies(debouncedQuery);
  const { navigate } = useNavigation();

  const hasQuery = trimmedInput.length > 0;
  const querySettled = hasQuery && trimmedInput === debouncedQuery;
  const isWaitingForResults = hasQuery && (isFetching || !querySettled);
  const hasSettledResults = querySettled && !isFetching;
  const movies = data?.results ?? [];
  const errorMessage =
    error instanceof Error ? error.message : SEARCH_ERROR_FALLBACK;

  const showDropdown =
    isFocused &&
    !isDismissed &&
    fieldHeight > 0 &&
    hasSettledResults &&
    (isSuccess || isError);

  const cancelScheduledBlur = () => {
    if (blurTimeoutRef.current == null) {
      return;
    }

    clearTimeout(blurTimeoutRef.current);
    blurTimeoutRef.current = null;
  };

  useEffect(() => cancelScheduledBlur, []);

  const focusSearch = () => {
    cancelScheduledBlur();
    setIsDismissed(false);
    setIsFocused(true);
  };

  const dismissDropdown = () => {
    cancelScheduledBlur();
    setIsDismissed(true);
    setIsFocused(false);
    Keyboard.dismiss();
  };

  const scheduleBlur = () => {
    blurTimeoutRef.current = setTimeout(() => {
      setIsFocused(false);
    }, BLUR_DISMISS_MS);
  };

  const openMovie = (movieId: number) => {
    cancelScheduledBlur();
    setIsFocused(false);
    navigate('MovieDetails', { movieId });
  };

  const updateSearchTerm = (value: string) => {
    setIsDismissed(false);
    setSearchTerm(value);
  };

  const rememberFieldHeight = (height: number) => {
    setFieldHeight(currentHeight =>
      currentHeight === height ? currentHeight : height,
    );
  };

  return (
    <>
      <View
        style={styles.field}
        onLayout={event => {
          rememberFieldHeight(event.nativeEvent.layout.height);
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
          onBlur={scheduleBlur}
          onChangeText={updateSearchTerm}
          onFocus={focusSearch}
        />
        {isWaitingForResults ? (
          <ActivityIndicator color={colors.accent} size="small" />
        ) : null}
        {hasSettledResults ? (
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
            onPress={dismissDropdown}
          />
          <SearchResultsDropdown
            errorMessage={errorMessage}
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
