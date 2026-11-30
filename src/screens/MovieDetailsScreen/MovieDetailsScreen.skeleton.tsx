import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { styles } from './MovieDetailsScreen.styles';

const OVERVIEW_LINES = ['100%', '96%', '88%', '72%'];

export function MovieDetailsSkeleton() {
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      accessibilityLabel="Loading movie details"
      style={[styles.skeletonRoot, { opacity }]}
    >
      <View style={styles.hero}>
        <View style={styles.skeletonPoster} />
      </View>
      <View style={styles.skeletonTitle} />
      <View style={styles.skeletonPill} />
      <View style={styles.divider} />
      <View style={[styles.skeletonLine, styles.skeletonFacts]} />
      <View style={[styles.skeletonLine, styles.skeletonGenres]} />
      <View style={styles.skeletonTagline} />
      <View style={styles.skeletonHeading} />
      {OVERVIEW_LINES.map(width => (
        <View key={width} style={[styles.skeletonOverview, { width }]} />
      ))}
      <View style={styles.skeletonCredits}>
        {Array.from({ length: 4 }, (_, index) => (
          <View key={index} style={styles.skeletonCredit}>
            <View style={styles.skeletonCreditName} />
            <View style={styles.skeletonCreditJob} />
          </View>
        ))}
      </View>
    </Animated.View>
  );
}
