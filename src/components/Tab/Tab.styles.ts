import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#0E1621',
    borderColor: '#3A485C',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 2,
    alignSelf: 'center',
    gap: 24,
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
  },
  tabPressed: {
    opacity: 0.75,
  },
  highlight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: -14,
    right: -14,
    borderRadius: 999,
    backgroundColor: '#142234',
  },
  label: {
    color: '#E9EDF1',
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  labelSelected: {
    color: '#8AE4BD',
  },
});
