import type {
  PersonSearchResultDto,
  TitleSearchResultDto,
} from "../types/api.ts";
import { idFromUri } from "./uri.ts";

export interface TitleSearchResult {
  id: string;
  title: string;
}

export interface PersonSearchResult {
  id: string;
  name: string;
}

export function toTitleSearchResult(dto: TitleSearchResultDto): TitleSearchResult {
  return {
    id: idFromUri(dto.uri),
    title: dto.title,
  };
}

export function toPersonSearchResult(dto: PersonSearchResultDto): PersonSearchResult {
  return {
    id: idFromUri(dto.uri),
    name: dto.name,
  };
}
