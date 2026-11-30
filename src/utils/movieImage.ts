const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const posterSizes = [
  'w92',
  'w154',
  'w185',
  'w342',
  'w500',
  'w780',
  'original',
] as const;

export const backdropSizes = ['w300', 'w780', 'w1280', 'original'] as const;

export type PosterSize = (typeof posterSizes)[number];
export type BackdropSize = (typeof backdropSizes)[number];

export const listPosterSize = 'w342' satisfies PosterSize;
export const detailPosterSize = 'w500' satisfies PosterSize;
export const detailBackdropSize = 'w1280' satisfies BackdropSize;

function buildImageUrl(
  path: string | null | undefined,
  size: PosterSize | BackdropSize,
): string | undefined {
  if (path == null) {
    return undefined;
  }

  const trimmedPath = path.trim();

  if (trimmedPath.length === 0) {
    return undefined;
  }

  const normalizedPath = trimmedPath.startsWith('/')
    ? trimmedPath
    : `/${trimmedPath}`;

  return `${TMDB_IMAGE_BASE_URL}/${size}${normalizedPath}`;
}

export function getPosterUrl(
  path: string | null | undefined,
  size: PosterSize = listPosterSize,
): string | undefined {
  return buildImageUrl(path, size);
}

export function getBackdropUrl(
  path: string | null | undefined,
  size: BackdropSize = detailBackdropSize,
): string | undefined {
  return buildImageUrl(path, size);
}
