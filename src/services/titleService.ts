
import type {
  EpisodeDto,
  Page as PageDto,
  PopularActorDto,
  TitleDetailsDto,
  TitleSummaryDto,
} from "../types/api.ts";
import { toPage, type Page } from "../models/page.ts";
import { toPersonSummary, type PersonSummary } from "../models/person.ts";
import {
  toEpisode,
  toTitle,
  toTitleSummary,
  type Episode,
  type Title,
  type TitleSummary,
} from "../models/title.ts";
import { apiGet } from "./api.ts";

const PAGE_SIZE = 6;
const HOME_PAGE_SIZE = 10;

export async function getTitle(id: string): Promise<Title> {
  const dto = await apiGet<TitleDetailsDto>(
    `/titles/${encodeURIComponent(id)}`,
  );
  return toTitle(dto);
}

export async function getPopularActors(
  title: string,
  page: number,
): Promise<Page<PersonSummary>> {
  const dto = await apiGet<PageDto<PopularActorDto>>(
    `/titles/popular-actors?title=${encodeURIComponent(title)}&page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toPersonSummary);
}

export async function getEpisodes(
  id: string,
  page: number,
): Promise<Page<Episode>> {
  const dto = await apiGet<PageDto<EpisodeDto>>(
    `/titles/${encodeURIComponent(id)}/episodes?page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toEpisode);
}

export async function getTopRatedMovies(): Promise<TitleSummary[]> {
  const dto = await apiGet<PageDto<TitleSummaryDto>>(
    `/titles/top-rated?page=1&pageSize=${HOME_PAGE_SIZE}`,
  );
  return dto.items.map(toTitleSummary);
}

export async function getFanFavoriteMovies(): Promise<TitleSummary[]> {
  const dto = await apiGet<PageDto<TitleSummaryDto>>(
    `/titles/fan-favorites?page=1&pageSize=${HOME_PAGE_SIZE}`,
  );
  return dto.items.map(toTitleSummary);
}

export async function getTrendingPeople(
  movies: TitleSummary[],
): Promise<PersonSummary[]> {
  const popularMovies = movies.slice(0, 3);

  const actorPages = await Promise.all(
    popularMovies.map((movie) => getPopularActors(movie.title, 1)),
  );

  const appearances = new Map<
    string,
    { person: PersonSummary; count: number }
  >();

  for (const page of actorPages) {
    for (const person of page.items) {
      const existing = appearances.get(person.id);

      if (existing) {
        existing.count += 1;
      } else {
        appearances.set(person.id, { person, count: 1 });
      }
    }
  }

  return Array.from(appearances.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, HOME_PAGE_SIZE)
    .map((entry) => entry.person);
}
