import type {
  KnownForTitleDto,
  PersonDetailsDto,
  PersonSearchResultDto,
} from "../types/api.ts";
import { idFromUri } from "./uri.ts";

export interface KnownForTitle {
  id: string;
  title: string;
  type: string;
}

export interface Person {
  id: string;
  name: string;
  birthYear: number | null;
  deathYear: number | null;
  knownFor: KnownForTitle[];
}

// Short form of a person, shown by PersonCard in lists.
export interface PersonSummary {
  id: string;
  name: string;
}

export function toPersonSummary(dto: PersonSearchResultDto): PersonSummary {
  return {
    id: idFromUri(dto.uri),
    name: dto.name,
  };
}

function toKnownForTitle(dto: KnownForTitleDto): KnownForTitle {
  return {
    id: idFromUri(dto.uri),
    title: dto.title,
    type: dto.type,
  };
}

export function toPerson(dto: PersonDetailsDto): Person {
  return {
    id: idFromUri(dto.uri),
    name: dto.name,
    birthYear: dto.birthYear,
    deathYear: dto.deathYear,
    knownFor: dto.knownFor.map(toKnownForTitle),
  };
}

// "1970–", "1930–2020", "?–2001", or "" when both years are unknown.
export function formatLifespan(person: Person): string {
  if (person.birthYear === null && person.deathYear === null) {
    return "";
  }

  return `${person.birthYear ?? "?"}–${person.deathYear ?? ""}`;
}
