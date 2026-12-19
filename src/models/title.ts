import type {
  EpisodeDto,
  TitleDetailsDto,
  TitleRatingDto,
  TitleSummaryDto,
} from "../types/api.ts";
import { idFromUri } from "./uri.ts";

export interface TitleRating {
  platform: string;
  average: number;
  votes: number;
  scale: number | null;
}

export interface Title {
  id: string;
  type: string;
  title: string;
  releaseYear: number | null;
  endYear: number | null;
  runtime: number | null;
  plot: string | null;
  posterUrl: string | null;
  genres: string[];
  ratings: TitleRating[];
}

// Short form of a title, shown by TitleCard in lists.
export interface TitleSummary {
  id: string;
  title: string;
  releaseYear: number | null;
  posterUrl: string | null;
  rating: number | null;
}

export function toTitleSummary(dto: TitleSummaryDto): TitleSummary {
  return {
    id: idFromUri(dto.uri),
    title: dto.title,
    releaseYear: dto.releaseYear,
    posterUrl: dto.poster,
    rating: dto.rating,
  };
}

export interface Episode extends TitleSummary {
  season: number | null;
  episode: number | null;
}

export function toEpisode(dto: EpisodeDto): Episode {
  return {
    ...toTitleSummary(dto),
    season: dto.season,
    episode: dto.episode,
  };
}

function toTitleRating(dto: TitleRatingDto): TitleRating {
  return {
    platform: dto.platform,
    average: dto.average,
    votes: dto.votes,
    scale: dto.scale,
  };
}

export function toTitle(dto: TitleDetailsDto): Title {
  return {
    id: idFromUri(dto.uri),
    title: dto.title,
    type: dto.type,
    releaseYear: dto.releaseYear,
    endYear: dto.endYear,
    runtime: dto.runtime,
    plot: dto.plot,
    posterUrl: dto.poster,
    genres: dto.genres,
    ratings: dto.ratings.map(toTitleRating),
  };
}

// "2010", "2022–2025", or "" when the year is unknown.
export function formatYears(title: Title): string {
  if (title.releaseYear === null) {
    return "";
  }

  return title.endYear === null
    ? `${title.releaseYear}`
    : `${title.releaseYear}–${title.endYear}`;
}

// 148 -> "2h 28m", 45 -> "45m", null -> "".
export function formatRuntime(minutes: number | null): string {
  if (minutes === null) {
    return "";
  }

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? `${hours}h ${rest}m` : `${rest}m`;
}
