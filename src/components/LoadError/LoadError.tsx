import { Pressable, Text, View } from 'react-native';
import { styles } from './LoadError.styles';

type LoadErrorProps = {
  message?: string;
  onRetry?: () => void;
};

export function LoadError({
  message = 'Something went wrong.',
  onRetry,
}: LoadErrorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Could not load movies</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonLabel}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
