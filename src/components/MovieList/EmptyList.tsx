import { View, Text } from 'react-native';
import { styles } from './MovieList.styles';

type EmptyListProps = {
  title: string;
  message: string;
};

export function EmptyList({ title, message }: EmptyListProps) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyMessage}>{message}</Text>
    </View>
  );
}
