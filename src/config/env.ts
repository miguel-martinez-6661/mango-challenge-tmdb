import { TMDB_ACCESS_TOKEN } from '@env';

function readAccessToken(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : '';
}

export const env = {
  tmdbAccessToken: readAccessToken(TMDB_ACCESS_TOKEN),
};

export function assertTmdbConfigured(): void {
  if (env.tmdbAccessToken.length === 0) {
    throw new Error('TMDB_ACCESS_TOKEN is not set.');
  }
}
