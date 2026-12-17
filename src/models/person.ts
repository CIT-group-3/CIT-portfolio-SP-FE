import type { KnownForTitleDto, PersonDetailsDto } from "../types/api.ts";

// The frontend's own representation of a person, independent of the API shape.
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

// "/people/nm0634240" -> "nm0634240"
export function idFromUri(uri: string): string {
  return decodeURIComponent(uri.slice(uri.lastIndexOf("/") + 1));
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
