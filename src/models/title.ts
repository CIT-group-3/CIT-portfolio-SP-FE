import type { TitleDetailsDto, TitleRatingDto } from "../types/api.ts";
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
