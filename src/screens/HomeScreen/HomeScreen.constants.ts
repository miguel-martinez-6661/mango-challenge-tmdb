import { MovieListType } from '@/types/movies';

export const TABS = [
  { id: MovieListType.Popular, label: 'Popular' },
  { id: MovieListType.TopRated, label: 'Top Rated' },
  { id: MovieListType.Upcoming, label: 'Upcoming' },
] as const;

export const availableTabs = TABS.map(tab => ({
  id: tab.id,
  label: tab.label,
}));
