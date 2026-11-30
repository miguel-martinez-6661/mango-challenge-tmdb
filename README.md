# Mango Challenge

Cliente en React Native para un challenge de TMDB. La app lista películas, las busca y abre una pantalla de detalle.


## Screenshots

<table>
  <tr>
    <th>iOS</th>
    <th>Android</th>
  </tr>
  <tr>
    <td>
      <img width="320" alt="Screenshot iPhone 16 Pro Max 2026-11-30 at 17 05 01" src="https://github.com/user-attachments/assets/ef034406-1d54-46c7-bfaf-cdae411f01ab" />
    </td>
    <td>
<img width="320" alt="image" src="https://github.com/user-attachments/assets/15bedde2-e0e5-4e70-bf48-b8b34c03ff8c" />
    </td>
  </tr>
</table>




## Stack

- React Native CLI 0.88 con TypeScript en modo estricto
- React Navigation 7, API estática, native stack
- TanStack Query 5
- Axios
- React Native StyleSheet

Bun es el gestor de paquetes. El nombre del proyecto nativo es `mangoChallenge`, el mismo que ya registró la CLI de React Native.

## Arquitectura

El código está dividido por capas dentro de `src/`. Cada capa tiene una sola responsabilidad, y las features no viven en carpetas propias.

| Capa         | Responsabilidad                                                       |
| ------------ | --------------------------------------------------------------------- |
| `api`        | Cliente de Axios y funciones de request a TMDB. Sin React.            |
| `types`      | Modelos de respuesta de TMDB, con los campos en snake_case de la API. |
| `config`     | Validación del entorno y el `QueryClient` compartido.                 |
| `hooks`      | Hooks de TanStack Query y un hook genérico de debounce.               |
| `navigation` | Native stack estático.                                                |
| `components` | UI reutilizable: cards, listas, tabs y errores.                       |
| `screens`    | Pantallas, sus StyleSheets y helpers que solo usa esa pantalla.       |
| `theme`      | Tokens de color, espaciado, tipografía y radio.                       |
| `utils`      | Helpers usados por más de una pantalla, como las URLs de imágenes.    |

Los componentes viven en `src/components/<Component>/`. Los helpers que usa una sola pantalla viven en `screens/<Screen>/utils/`. Los helpers compartidos quedan en `src/utils/`. Cada archivo se importa directo. No hay archivos barrel `index.ts`. Los estilos están junto al componente, como `<Component>.styles.ts`.

`App.tsx` es la raíz de composición. Renderiza `SafeAreaProvider`, `QueryClientProvider` y `RootNavigator`. El `QueryClient` se crea en `src/config/queryClient.ts`, fuera del render. No hay un componente provider extra.

El código de la aplicación se importa con el alias `@/`, que apunta a `src/`. El path mapping de TypeScript, el resolver de Metro y el mapper de Jest lo entienden.

TanStack Query es dueño de las películas, los resultados de búsqueda, la paginación, la caché y el estado de las requests. El campo de búsqueda guarda su texto en el estado del componente. No hay un store de cliente.
Nota: El gestor de estado global (Redux, Zustand, etc.) no se usa en este challenge, ya que TanStack Query aparte de gestionar el estado de las requests, también gestiona el caching de las peticiones (server state). Por lo que no es necesario un store de cliente. Pero cabe mencionar que si deberia escoger un gestor de estado global para el manejo de estado global de cliente, usaria Zustand ya que es un gestor de estado global ligero y facil de usar y no requiere de mucho boilerplate como otros gestores de estado global como Redux.

## Requisitos

- Node.js 22.11 o superior
- Bun 1.4.2
- JDK 17
- Android SDK, para builds de Android
- Xcode y CocoaPods, para builds de iOS
- Ruby, usado a través del `Gemfile` del repositorio

## Instalación

```sh
bun install
bundle install

# Dependiendo del env usar
cd ios && bundle exec pod install && cd ..

# O usar npx pod-install en el root del proyecto
npx pod-install ios
```

Vuelve a correr `bundle exec pod install` después de cambiar dependencias nativas.

El Podfile permite includes no modulares dentro de framework modules. Si no, Xcode 27 se detiene al compilar los headers precompilados de React Native para los pods de navegación.

## Entorno

Las requests a TMDB usan un token de acceso de lectura. La app no incluye un token.

1. Abre la [configuración de la API de TMDB](https://www.themoviedb.org/settings/api).
2. Copia el **API Read Access Token**. No uses la API Key corta de la v3. El cliente envía el token como `Authorization: Bearer`.
3. Copia el archivo de ejemplo y pega el token:

```sh
cp .env.example .env
```

```env
TMDB_ACCESS_TOKEN=your_read_access_token
```

4. Reinicia Metro para que Babel incruste el valor nuevo:

```sh
bun start --reset-cache
```

`.env` está en gitignore. `.env.example` sí está en el repositorio y contiene un token vacío. Las requests sin token fallan antes de enviarse, con un error que indica configurar `TMDB_ACCESS_TOKEN`. Este proyecto nunca escribe el token en los logs.

El token tampoco es un secreto. `react-native-dotenv` lo incrusta en el bundle de JavaScript, y se puede extraer de una app compilada. Trátalo como configuración pública del cliente. Setup oficial de TMDB: [Getting started](https://developer.themoviedb.org/docs/getting-started).

## Ejecución

Arranca Metro:

```sh
bun start
```

En una segunda terminal:

```sh
bun run android
bun run ios
```

## Chequeos

```sh
bun run typecheck
bun run lint
bun run format
bun run test
```

## Qué está implementado

- Rutas tipadas del native stack: `Home` y `MovieDetails`
- `MovieDetails` exige un `movieId` numérico
- Cliente de Axios para `https://api.themoviedb.org/3`
- `getPopularMovies`, `getMovieDetails` y `searchMovies`
- `usePopularMovies`, `useMovieDetails`, `useSearchMovies` y `useDebounce`
- Helper de URLs de imágenes de TMDB
- Tokens del tema oscuro
- Pantallas de home y de detalle, con estados de lista, error y carga

## Qué no está implementado

- Paginación de `FlatList` - No lo vi en el enunciado del challenge por lo que no esta incluido.
- Favoritos, autenticación, almacenamiento offline y animaciones
