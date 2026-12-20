import type { SearchHistoryEntryDto } from "../types/api.ts";
import { idFromUri } from "./uri.ts";

export interface SearchHistoryEntry {
  id: string;
  query: string;
  searchedAt: string | null;
}

export function toSearchHistoryEntry(dto: SearchHistoryEntryDto): SearchHistoryEntry {
  return {
    id: idFromUri(dto.uri),
    query: dto.query ?? "",
    searchedAt: dto.searchedAt,
  };
}
