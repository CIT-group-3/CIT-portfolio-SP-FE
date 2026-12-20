import type { PersonBookmarkDto, TitleBookmarkDto } from "../types/api.ts";
import { idFromUri } from "./uri.ts";

export interface TitleBookmark {
  id: string;
  title: string;
  type: string;
}

export interface PersonBookmark {
  id: string;
  name: string;
}

export function toTitleBookmark(dto: TitleBookmarkDto): TitleBookmark {
  return {
    id: idFromUri(dto.title.uri),
    title: dto.title.name,
    type: dto.title.type,
  };
}

export function toPersonBookmark(dto: PersonBookmarkDto): PersonBookmark {
  return {
    id: idFromUri(dto.person.uri),
    name: dto.person.name,
  };
}
