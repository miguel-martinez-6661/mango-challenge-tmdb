import axios from 'axios';
import { env } from '@/config/env';

const TMDB_API_BASE_URL = 'https://api.themoviedb.org/3';
const REQUEST_TIMEOUT_MS = 15000;

export const apiClient = axios.create({
  baseURL: TMDB_API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${env.tmdbAccessToken}`,
  },
});
