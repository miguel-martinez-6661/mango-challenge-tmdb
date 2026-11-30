export type Genre = {
  id: number;
  name: string;
};

export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type BelongsToCollection = {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
};

export type MovieCastMember = {
  id: number;
  name: string;
  character: string;
};

export type MovieCrewMember = {
  id: number;
  credit_id: string;
  name: string;
  job: string;
  department: string;
};

export type MovieCredits = {
  cast: MovieCastMember[];
  crew: MovieCrewMember[];
};

export type MovieVideo = {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
};

export type MovieVideos = {
  results: MovieVideo[];
};

export type MovieReleaseDate = {
  certification: string;
  iso_639_1: string;
  note: string;
  release_date: string;
  type: number;
};

export type MovieReleaseRegion = {
  iso_3166_1: string;
  release_dates: MovieReleaseDate[];
};

export type MovieReleaseDates = {
  results: MovieReleaseRegion[];
};

export type MovieDetails = {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: BelongsToCollection | null;
  budget: number;
  genres: Genre[];
  homepage: string | null;
  id: number;
  imdb_id: string | null;
  original_language: string;
  original_title: string;
  overview: string | null;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  revenue: number;
  runtime: number | null;
  status: string;
  tagline: string | null;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  credits?: MovieCredits;
  videos?: MovieVideos;
  release_dates?: MovieReleaseDates;
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export enum MovieListType {
  Popular = 'popular',
  TopRated = 'top_rated',
  Upcoming = 'upcoming',
}
