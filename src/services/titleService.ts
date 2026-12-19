import type {
  EpisodeDto,
  Page as PageDto,
  PopularActorDto,
  TitleDetailsDto,
} from "../types/api.ts";
import { toPage, type Page } from "../models/page.ts";
import { toPersonSummary, type PersonSummary } from "../models/person.ts";
import { toEpisode, toTitle, type Episode, type Title } from "../models/title.ts";
import { apiGet } from "./api.ts";

const PAGE_SIZE = 6;

export async function getTitle(id: string): Promise<Title> {
  const dto = await apiGet<TitleDetailsDto>(
    `/titles/${encodeURIComponent(id)}`,
  );
  return toTitle(dto);
}

// Actors in the title, most popular first (1-D.8). The backend finds the
// title by its name.
export async function getPopularActors(
  title: string,
  page: number,
): Promise<Page<PersonSummary>> {
  const dto = await apiGet<PageDto<PopularActorDto>>(
    `/titles/popular-actors?title=${encodeURIComponent(title)}&page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toPersonSummary);
}

// Episodes of a series in season and episode order. Empty for other titles.
export async function getEpisodes(
  id: string,
  page: number,
): Promise<Page<Episode>> {
  const dto = await apiGet<PageDto<EpisodeDto>>(
    `/titles/${encodeURIComponent(id)}/episodes?page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toEpisode);
}
