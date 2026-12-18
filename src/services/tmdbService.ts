
// Data access for The Movie Database (TMDB).

const TMDB_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w185";
const POSTER_URL = "https://image.tmdb.org/t/p/w342";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

interface FindResponse {
  person_results: { id: number }[];
  movie_results: { poster_path: string | null }[];
  tv_results: { poster_path: string | null }[];
}

interface ImagesResponse {
  profiles: { file_path: string }[];
}

async function tmdbGet<T>(path: string): Promise<T> {
  const url = new URL(TMDB_URL + path);
  url.searchParams.set("api_key", API_KEY);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

async function findTmdbPersonId(imdbId: string): Promise<number | null> {
  const result = await tmdbGet<FindResponse>(
    `/find/${encodeURIComponent(imdbId)}?external_source=imdb_id`,
  );

  return result.person_results[0]?.id ?? null;
}

// Retrieve a person's profile pictures.
export async function getPersonImageUrls(imdbId: string): Promise<string[]> {
  const tmdbId = await findTmdbPersonId(imdbId);

  if (tmdbId === null) {
    return [];
  }

  const images = await tmdbGet<ImagesResponse>(`/person/${tmdbId}/images`);

  return images.profiles.map((profile) => IMAGE_URL + profile.file_path);
}

// Retrieve a movie or TV poster using its IMDb ID.
export async function getTitlePosterUrl(imdbId: string): Promise<string | null> {
  const result = await tmdbGet<FindResponse>(
    `/find/${encodeURIComponent(imdbId)}?external_source=imdb_id`,
  );

  const posterPath =
    result.movie_results[0]?.poster_path ??
    result.tv_results[0]?.poster_path;

  return posterPath ? POSTER_URL + posterPath : null;
}
