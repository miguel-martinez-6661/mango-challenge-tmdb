import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

export const styles = StyleSheet.create({
  ring: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#081c22',
  },
  high: {
    borderColor: '#21d07a',
  },
  mid: {
    borderColor: '#d2d531',
  },
  low: {
    borderColor: '#db2360',
  },
  empty: {
    borderColor: '#666666',
  },
  value: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 16,
  },
  unit: {
    fontSize: 8,
    fontWeight: '700',
  },
});
