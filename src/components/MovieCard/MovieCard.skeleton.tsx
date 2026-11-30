import { Animated, View } from 'react-native';
import { styles } from './MovieCard.styles';

type MovieCardSkeletonProps = {
  opacity: Animated.Value;
};

export function MovieCardSkeleton({ opacity }: MovieCardSkeletonProps) {
  return (
    <Animated.View style={[styles.container, styles.skeleton, { opacity }]}>
      <View style={styles.skeletonImage} />
      <View style={styles.skeletonTitle} />
      <View style={styles.skeletonSubtitle} />
    </Animated.View>
  );
}
