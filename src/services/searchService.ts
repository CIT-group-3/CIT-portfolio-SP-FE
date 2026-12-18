import type {
  Page as PageDto,
  PersonSearchResultDto,
  TitleSummaryDto,
} from "../types/api.ts";
import { toPage, type Page } from "../models/page.ts";
import { toPersonSummary, type PersonSummary } from "../models/person.ts";
import { toTitleSummary, type TitleSummary } from "../models/title.ts";
import { apiGet } from "./api.ts";

const PAGE_SIZE = 10;

// Searches are recorded in the user's history when logged in (the cookie is sent).
export async function searchTitles(
  query: string,
  page: number,
): Promise<Page<TitleSummary>> {
  const dto = await apiGet<PageDto<TitleSummaryDto>>(
    `/titles/search?q=${encodeURIComponent(query)}&page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toTitleSummary);
}

export async function searchPeople(
  query: string,
  page: number,
): Promise<Page<PersonSummary>> {
  const dto = await apiGet<PageDto<PersonSearchResultDto>>(
    `/people/search?q=${encodeURIComponent(query)}&page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toPersonSummary);
}
