import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';

export const styles = StyleSheet.create({
  dropdown: {
    marginTop: spacing.lg,
    zIndex: 1,
    elevation: 1,
    maxHeight: 320,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  status: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  statusText: {
    color: colors.textMuted,
    fontSize: typography.caption.fontSize,
    lineHeight: typography.caption.lineHeight,
  },
});
