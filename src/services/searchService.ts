import type {
  Page as PageDto,
  PersonSearchResultDto,
  TitleSearchResultDto,
} from "../types/api.ts";
import { toPage, type Page } from "../models/page.ts";
import {
  toPersonSearchResult,
  toTitleSearchResult,
  type PersonSearchResult,
  type TitleSearchResult,
} from "../models/search.ts";
import { apiGet } from "./api.ts";

// Searches are recorded in the user's history when logged in (the cookie is sent).
export async function searchTitles(
  query: string,
  page: number,
): Promise<Page<TitleSearchResult>> {
  const dto = await apiGet<PageDto<TitleSearchResultDto>>(
    `/titles/search?q=${encodeURIComponent(query)}&page=${page}`,
  );
  return toPage(dto, toTitleSearchResult);
}

export async function searchPeople(
  query: string,
  page: number,
): Promise<Page<PersonSearchResult>> {
  const dto = await apiGet<PageDto<PersonSearchResultDto>>(
    `/people/search?q=${encodeURIComponent(query)}&page=${page}`,
  );
  return toPage(dto, toPersonSearchResult);
}
