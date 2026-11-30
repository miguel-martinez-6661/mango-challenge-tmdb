import { StyleSheet } from 'react-native';
import { colors } from '@/theme';

const CARD_PADDING = 10;
const POSTER_HEIGHT = 260;
const TITLE_MARGIN_TOP = 10;
const TITLE_LINE_HEIGHT = 20;
const TITLE_LINES = 2;
const SCORE_MARGIN_TOP = 10;
const SCORE_ROW_HEIGHT = 18;

export const movieCardRowHeight =
  CARD_PADDING +
  POSTER_HEIGHT +
  TITLE_MARGIN_TOP +
  TITLE_LINE_HEIGHT * TITLE_LINES +
  SCORE_MARGIN_TOP +
  SCORE_ROW_HEIGHT +
  CARD_PADDING;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: CARD_PADDING,
  },
  image: {
    height: POSTER_HEIGHT,
    width: '100%',
    borderRadius: 10,
  },
  title: {
    height: TITLE_LINE_HEIGHT * TITLE_LINES,
    marginTop: TITLE_MARGIN_TOP,
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: TITLE_LINE_HEIGHT,
    color: colors.text,
    includeFontPadding: false,
  },
  score: {
    flexDirection: 'row',
    alignItems: 'center',
    height: SCORE_ROW_HEIGHT,
    marginTop: SCORE_MARGIN_TOP,
  },
  scoreValue: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: SCORE_ROW_HEIGHT,
    color: colors.accent,
    includeFontPadding: false,
  },
  voteCount: {
    flexShrink: 1,
    marginLeft: 8,
    fontSize: 12,
    lineHeight: SCORE_ROW_HEIGHT,
    color: colors.textMuted,
    includeFontPadding: false,
  },
  skeleton: {
    height: movieCardRowHeight,
  },
  skeletonImage: {
    height: POSTER_HEIGHT,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  skeletonTitle: {
    height: 16,
    width: '80%',
    marginTop: 10,
    borderRadius: 4,
    backgroundColor: colors.surface,
  },
  skeletonSubtitle: {
    height: 14,
    width: '45%',
    marginTop: 8,
    borderRadius: 4,
    backgroundColor: colors.surface,
  },
});
