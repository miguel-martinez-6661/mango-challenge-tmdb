import type { MovieCrewMember, MovieDetails } from '@/types/movies';
import {
  detailPosterSize,
  getBackdropUrl,
  getPosterUrl,
} from '@/utils/movieImage';

const FEATURED_JOBS = [
  'Director',
  'Screenplay',
  'Writer',
  'Story',
  'Novel',
  'Characters',
  'Adaptation',
  'Creator',
  'Theatre Play',
] as const;

const THEATRICAL_RELEASE = new Set([2, 3]);

export type FeaturedCredit = {
  id: number;
  name: string;
  job: string;
};

export type ReleaseInfo = {
  certification?: string;
  dateLabel?: string;
  country?: string;
};

export function userScorePercent(
  voteAverage: number,
  voteCount: number,
): number | undefined {
  if (voteCount <= 0) {
    return undefined;
  }

  return Math.round(voteAverage * 10);
}

export function reactionsForScore(percent: number): string[] {
  if (percent >= 70) {
    return ['🔥', '😍', '👏'];
  }

  if (percent >= 50) {
    return ['😬', '😐', '🤔'];
  }

  return ['🤢', '🤒', '😭'];
}

export function releaseYear(releaseDate: string): string | undefined {
  return /^(\d{4})/.exec(releaseDate)?.[1];
}

export function formatRuntime(runtime: number | null): string | undefined {
  if (runtime == null || runtime <= 0) {
    return undefined;
  }

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  if (hours > 0 && minutes > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  return `${minutes}m`;
}

export function formatGenres(genres: { name: string }[]): string | undefined {
  const names = genres.map(genre => genre.name).filter(name => name.length > 0);

  if (names.length === 0) {
    return undefined;
  }

  if (names.length === 1) {
    return names[0];
  }

  if (names.length === 2) {
    return `${names[0]} and ${names[1]}`;
  }

  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

export function getTrailerUrl(movie: MovieDetails): string | undefined {
  const videos = movie.videos?.results ?? [];
  const trailer =
    videos.find(
      video =>
        video.site === 'YouTube' && video.type === 'Trailer' && video.official,
    ) ??
    videos.find(
      video => video.site === 'YouTube' && video.type === 'Trailer',
    ) ??
    videos.find(video => video.site === 'YouTube' && video.type === 'Teaser');

  if (!trailer) {
    return undefined;
  }

  return `https://www.youtube.com/watch?v=${trailer.key}`;
}

export function getFeaturedCredits(crew: MovieCrewMember[]): FeaturedCredit[] {
  const ranked = crew
    .map((member, index) => ({
      member,
      index,
      rank: FEATURED_JOBS.findIndex(job => job === member.job),
    }))
    .filter(item => item.rank >= 0)
    .sort((left, right) => left.rank - right.rank || left.index - right.index);

  const seen = new Set<string>();
  const credits: FeaturedCredit[] = [];

  for (const item of ranked) {
    const key = `${item.member.id}:${item.member.job}`;

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    credits.push({
      id: item.member.id,
      name: item.member.name,
      job: item.member.job,
    });

    if (credits.length === 6) {
      break;
    }
  }

  return credits;
}

export function getReleaseInfo(movie: MovieDetails): ReleaseInfo {
  const unitedStates = movie.release_dates?.results.find(
    region => region.iso_3166_1 === 'US',
  );
  const dates = unitedStates?.release_dates ?? [];
  const preferred =
    dates.find(
      date =>
        date.certification.length > 0 && THEATRICAL_RELEASE.has(date.type),
    ) ??
    dates.find(date => date.certification.length > 0) ??
    dates.find(date => THEATRICAL_RELEASE.has(date.type)) ??
    dates[0];

  const rawDate = preferred?.release_date || movie.release_date;
  const dateLabel = formatShortDate(rawDate);

  return {
    certification:
      preferred && preferred.certification.length > 0
        ? preferred.certification
        : undefined,
    dateLabel,
    country:
      unitedStates && preferred?.release_date && dateLabel ? 'US' : undefined,
  };
}

function formatShortDate(value: string | null | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);

  if (!match) {
    return undefined;
  }

  return `${match[2]}/${match[3]}/${match[1]}`;
}

export function formatVoteCount(voteCount: number) {
  return `${voteCount.toLocaleString('en-US')} votes`;
}

export function getMovieInfo(movie: MovieDetails) {
  const year = releaseYear(movie.release_date);
  const score = userScorePercent(movie.vote_average, movie.vote_count);
  const reactions = score == null ? [] : reactionsForScore(score);
  const release = getReleaseInfo(movie);
  const runtime = formatRuntime(movie.runtime);
  const genres = formatGenres(movie.genres);
  const trailerUrl = getTrailerUrl(movie);
  const credits = getFeaturedCredits(movie.credits?.crew ?? []);
  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getPosterUrl(movie.poster_path, detailPosterSize);
  const tagline = movie.tagline?.trim();
  const overview = movie.overview?.trim();

  return {
    year,
    score,
    reactions,
    release,
    runtime,
    genres,
    trailerUrl,
    credits,
    backdropUrl,
    posterUrl,
    tagline,
    overview,
  };
}
