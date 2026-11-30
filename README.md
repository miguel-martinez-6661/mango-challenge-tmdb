# Mango Challenge

React Native client for a TMDB coding challenge. The app lists movies, searches them, and opens a details screen.

## Stack

- React Native CLI 0.88 with TypeScript in strict mode
- React Navigation 7, static API, native stack
- TanStack Query 5
- Axios
- React Native StyleSheet

npm is the package manager. The native project name is `mangoChallenge`, which is the name already registered by the React Native CLI.

## Architecture

The code is split by layer under `src/`. Each layer has one job, and features are not split into their own folders.

| Layer        | Responsibility                                            |
| ------------ | --------------------------------------------------------- |
| `api`        | Axios client and TMDB request functions. No React.        |
| `types`      | TMDB response models, using the API's snake_case fields.  |
| `config`     | Environment validation and the shared `QueryClient`.      |
| `hooks`      | TanStack Query hooks and a generic debounce hook.         |
| `navigation` | Static native stack.                                      |
| `components` | Reusable UI such as cards, lists, tabs, and errors.       |
| `screens`    | Screens, their StyleSheets, and screen-only helpers.      |
| `theme`      | Color, spacing, type, and radius tokens.                  |
| `utils`      | Helpers used by more than one screen, such as image URLs. |

Components live in `src/components/<Component>/`. Helpers used by only one screen live in `screens/<Screen>/utils/`. Shared helpers stay in `src/utils/`. Each file is imported directly. There are no barrel `index.ts` files. Styles sit beside the component as `<Component>.styles.ts`.

`App.tsx` is the composition root. It renders `SafeAreaProvider`, `QueryClientProvider`, and `RootNavigator`. The `QueryClient` is created in `src/config/queryClient.ts`, outside of render. There is no extra provider component.

Import application code through the `@/` alias, which points at `src/`. TypeScript path mapping, the Metro resolver, and the Jest mapper all understand it.

TanStack Query owns movies, search results, pagination, cache, and request status. The search field keeps its text in component state. There is no client store.

## Prerequisites

- Node.js 22.11 or newer
- npm
- JDK 17
- Android SDK, for Android builds
- Xcode and CocoaPods, for iOS builds
- Ruby, used through the repository `Gemfile`

## Install

```sh
npm install
bundle install
cd ios && bundle exec pod install && cd ..
```

Run `bundle exec pod install` again after changing native dependencies.

The Podfile allows non-modular includes inside framework modules. Xcode 27 otherwise stops while compiling React Native's prebuilt headers for the navigation pods.

## Environment

TMDB requests use a read access token. The app does not contain a token.

1. Open [TMDB API settings](https://www.themoviedb.org/settings/api).
2. Copy the **API Read Access Token**. Do not use the short v3 API Key. The client sends the token as `Authorization: Bearer`.
3. Copy the example file and paste the token:

```sh
cp .env.example .env
```

```env
TMDB_ACCESS_TOKEN=your_read_access_token
```

4. Restart Metro so Babel inlines the new value:

```sh
npm start -- --reset-cache
```

`.env` is gitignored. `.env.example` is committed and contains an empty token. Requests made without a token fail before they are sent, with an error that tells you to configure `TMDB_ACCESS_TOKEN`. The token is never written to logs by this project.

The token is still not secret. `react-native-dotenv` inlines it into the JavaScript bundle, and someone can extract it from a built app. Treat it as public client configuration. Official TMDB setup: [Getting started](https://developer.themoviedb.org/docs/getting-started).

## Run

Start Metro:

```sh
npm start
```

In a second terminal:

```sh
npm run android
npm run ios
```

## Checks

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
```

## What is implemented

- Typed native-stack routes: `Home` and `MovieDetails`
- `MovieDetails` requires a numeric `movieId`
- Axios client for `https://api.themoviedb.org/3`
- `getPopularMovies`, `getMovieDetails`, and `searchMovies`
- `usePopularMovies`, `useMovieDetails`, `useSearchMovies`, and `useDebounce`
- TMDB image URL helper
- Dark theme tokens
- Home and movie details screens, including list, error, and loading states

## What is not implemented

- `FlatList` pagination
- Favorites, authentication, offline storage, and animations

## TMDB attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.
