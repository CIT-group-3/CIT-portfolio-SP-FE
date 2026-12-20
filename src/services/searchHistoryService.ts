import type { Page as PageDto, SearchHistoryEntryDto } from "../types/api.ts";
import {
  toSearchHistoryEntry,
  type SearchHistoryEntry,
} from "../models/searchHistory.ts";
import { apiGet } from "./api.ts";

export async function getSearchHistory(): Promise<SearchHistoryEntry[]> {
  const dto = await apiGet<PageDto<SearchHistoryEntryDto>>("/users/me/search-history");
  return dto.items.map(toSearchHistoryEntry);
}
