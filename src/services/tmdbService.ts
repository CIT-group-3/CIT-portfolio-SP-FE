// Data access for The Movie Database (TMDB). Kept separate from api.ts because
// TMDB has its own base URL, API key and error format.

const TMDB_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w185";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// Only the fields we use from TMDB's responses.
interface FindResponse {
  person_results: { id: number }[];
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

// IMDb id ("nm0634240") -> TMDB id (525), or null if TMDB doesn't know the person.
async function findTmdbPersonId(imdbId: string): Promise<number | null> {
  const result = await tmdbGet<FindResponse>(
    `/find/${encodeURIComponent(imdbId)}?external_source=imdb_id`,
  );
  return result.person_results[0]?.id ?? null;
}

// Full URLs of the person's profile pictures; empty if TMDB has none.
export async function getPersonImageUrls(imdbId: string): Promise<string[]> {
  const tmdbId = await findTmdbPersonId(imdbId);

  if (tmdbId === null) {
    return [];
  }

  const images = await tmdbGet<ImagesResponse>(`/person/${tmdbId}/images`);
  return images.profiles.map((profile) => IMAGE_URL + profile.file_path);
}
