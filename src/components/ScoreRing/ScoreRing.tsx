import { Text, View } from 'react-native';
import { styles } from './ScoreRing.styles';

type ScoreRingProps = {
  percent: number;
};

export function ScoreRing({ percent }: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const ringStyle =
    clamped >= 70
      ? styles.high
      : clamped >= 40
      ? styles.mid
      : clamped > 0
      ? styles.low
      : styles.empty;

  return (
    <View
      accessibilityLabel={`User score ${clamped} percent`}
      style={[styles.ring, ringStyle]}
    >
      <Text style={styles.value}>
        {clamped}
        <Text style={styles.unit}>%</Text>
      </Text>
    </View>
  );
}
